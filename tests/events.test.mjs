import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

import { fetchEvents } from '../src/api/events.ts';

const script = readFileSync(new URL('../apps-script/Code.gs', import.meta.url), 'utf8');

function setup(t) {
    const cache = new Map();
    const names = ['Выезды'];
    const rows = [
        ['title', 'type', 'expiredDate', 'private'],
        ['Сбор', 'Выезды', new Date(2026, 5, 22), 'hidden'],
        ['', '', '', 'hidden'],
    ];
    const book = {
        getSheetByName: year => year === '2026' && { getDataRange: () => ({ getValues: () => rows }) },
        getRangeByName: () => ({
            getCell: () => ({ getDataValidation: () => ({ getCriteriaValues: () => [names] }) }),
        }),
    };
    const context = vm.createContext({
        Date,
        PropertiesService: { getScriptProperties: () => ({ getProperty: () => '2026' }) },
        SpreadsheetApp: { openById: () => book },
        CacheService: { getScriptCache: () => ({
            get: key => cache.get(key),
            put: (key, body) => cache.set(key, body),
            remove: key => cache.delete(key),
        }) },
        LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
        Utilities: {
            DigestAlgorithm: { SHA_256: 'sha256' },
            Charset: { UTF_8: 'utf8' },
            computeDigest: (algorithm, data) => Array.from(new Int8Array(createHash(algorithm).update(data).digest())),
            newBlob: text => ({ getBytes: () => Buffer.from(text) }),
        },
        ContentService: { MimeType: {}, createTextOutput: text => ({ setMimeType: () => text }) },
    });
    vm.runInContext(script, context);
    const get = parameter => JSON.parse(context.doGet({ parameter }));
    t.mock.method(globalThis, 'fetch', async url => {
        const target = new URL(url);
        assert.equal(target.origin + target.pathname, 'https://script.google.com/macros/s/test/exec');
        return Response.json(get(Object.fromEntries(target.searchParams)));
    });
    return { get, rows, names, cache, refresh: context.refreshCalendar };
}

const load = (version, year = 2026) => fetchEvents(year, version, new AbortController().signal, 'test');

test('Public fields, SHA-256 and version-only response agree with the client', async t => {
    const { get } = setup(t);
    const { version, items, filterData } = await load();
    assert.equal(items.length, 1);
    assert.equal(items[0].type, 'vyezdy');
    assert.equal(filterData[0].id, items[0].type);
    assert.ok(!('private' in items[0]));
    assert.equal(version, createHash('sha256').update(JSON.stringify({ items, filterData })).digest('hex'));
    assert.deepEqual(get({ year: '2026', version }), { version });
    assert.equal(await load(version), null);
});

test('Edit trigger, cache eviction, filter changes and empty schedule', async t => {
    const { rows, names, cache, refresh } = setup(t);
    const first = await load();
    rows[1][0] = 'Новое';
    assert.equal(await load(first.version), null);
    refresh();
    const edited = await load(first.version);
    assert.equal(edited.items[0].title, 'Новое');
    names.push('Лекции');
    cache.clear();
    const filtered = await load(edited.version);
    assert.equal(filtered.filterData.length, 2);
    rows.splice(1);
    refresh();
    assert.deepEqual((await load(filtered.version)).items, []);
});

test('Errors cannot replace the saved schedule', async t => {
    const { rows, get } = setup(t);
    assert.ok(get({ year: 'internal' }).error);
    await assert.rejects(load(undefined, 2025));
    await assert.rejects(load(undefined, 26));
    rows[1][2] = '';
    await assert.rejects(load());
    fetch.mock.mockImplementation(async () => Response.json({ version: 'wrong', items: [] }));
    await assert.rejects(load());
    fetch.mock.mockImplementation(async () => new Response('', { status: 503 }));
    await assert.rejects(load());
});
