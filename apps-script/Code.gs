// Bound to the calendar spreadsheet. Run setupCalendar after configuring PUBLIC_YEARS.
function setupCalendar() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  if (!book) throw new Error('Откройте проект из таблицы');
  PropertiesService.getScriptProperties().setProperty('BOOK_ID', book.getId());
  refreshCalendar();
}

function publicYears_() {
  const years = (PropertiesService.getScriptProperties().getProperty('PUBLIC_YEARS') || '')
    .split(',').map(value => value.trim());
  if (!years.every(year => /^[1-9]\d{3}$/.test(year))) throw new Error('Проверьте PUBLIC_YEARS');
  return years;
}

function doGet(e) {
  try {
    const { year, version } = e?.parameter || {};
    if (!publicYears_().includes(year)) return json_({ error: 'Год недоступен' });
    const snapshot = snapshot_(year, false);
    return json_(snapshot.version === version ? { version } : snapshot);
  } catch (error) {
    console.error(error);
    return json_({ error: 'Не удалось получить расписание' });
  }
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

// The shared EventsType range can affect every year.
function refreshCalendar() {
  const failed = [];
  for (const year of publicYears_()) {
    try {
      snapshot_(year, true);
    } catch (error) {
      console.error(year, error);
      failed.push(year);
    }
  }
  if (failed.length) throw new Error('Проверьте листы ' + failed.join(', '));
}

function snapshot_(year, refresh) {
  const cache = CacheService.getScriptCache();
  const key = 'calendar-v1-' + year;
  const cached = !refresh && cache.get(key);
  if (cached) return JSON.parse(cached);

  const lock = LockService.getScriptLock();
  lock.waitLock(8000);
  try {
    if (refresh) cache.remove(key);
    const current = cache.get(key);
    if (current) return JSON.parse(current);

    const id = PropertiesService.getScriptProperties().getProperty('BOOK_ID');
    const book = SpreadsheetApp.openById(id);
    const sheet = book.getSheetByName(year);
    if (!sheet) throw new Error('Нет листа ' + year);
    const items = readEvents_(sheet);
    const rule = book.getRangeByName('EventsType').getCell(1, 1).getDataValidation();
    const source = rule.getCriteriaValues()[0];
    const names = Array.isArray(source) ? source : source.getDisplayValues().flat();
    const filterData = names.filter(Boolean).map(name => ({ id: transliterate_(name), name }));
    const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,
      JSON.stringify({ items, filterData }), Utilities.Charset.UTF_8);
    const version = bytes.map(b => (b & 255).toString(16).padStart(2, '0')).join('');
    const snapshot = { version, items, filterData };
    const body = JSON.stringify(snapshot);
    if (Utilities.newBlob(body).getBytes().length < 100000) cache.put(key, body, 300);
    return snapshot;
  } finally {
    lock.releaseLock();
  }
}

function readEvents_(sheet) {
  const [headers, ...rows] = sheet.getDataRange().getValues();
  const fields = ['startDate', 'expiredDate', 'title', 'location', 'responsiblePerson', 'description', 'type'];
  const keys = headers.filter(key => fields.includes(key));
  if (!['title', 'expiredDate', 'type'].every(key => keys.includes(key)) ||
      new Set(keys).size !== keys.length) throw new Error('Проверьте заголовки');
  const items = [];
  rows.forEach((row, index) => {
    const item = {};
    for (const key of keys) item[key] = row[headers.indexOf(key)];
    if (keys.every(key => item[key] === '')) return;
    const end = new Date(item.expiredDate);
    if (!item.title || !(item.expiredDate instanceof Date) || !Number.isFinite(end.getTime())) {
      throw new Error('Проверьте название и дату в строке ' + (index + 2));
    }
    end.setHours(23, 59, 59, 0);
    item.expiredDate = end.toUTCString();
    item.type = transliterate_(item.type);
    items.push(item);
  });
  return items;
}

function transliterate_(value) {
  const letters = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя';
  const latin = 'a b v g d e e zh z i y k l m n o p r s t u f h c ch sh sch - y - e yu ya'.split(' ');
  return String(value || '').toLowerCase().replace(/[ъь]/g, '')
    .replace(/[а-яё]/g, letter => latin[letters.indexOf(letter)])
    .replace(/[^0-9a-z]+/g, '-').replace(/^-|-$/g, '');
}
