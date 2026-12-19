# Календарь мероприятий КИР «Медвежий двор»

Веб-прибожение для просмотра календаря мероприятий клубного объединения / ролевого сообщества «Медвежий двор».

**Демо:** [calendar-weld-kappa.vercel.app](https://calendar-weld-kappa.vercel.app)

## Возможности

- Отображение мероприятий, сгруппированных по месяцам
- Фильтрация по типу мероприятия
- Возможность скрывать/показывать прошедшие события
- Выбор года через URL-параметр (`?year=2025`)
- Адаптивный интерфейс на русском языке

## Стек

- React 18 + TypeScript
- Create React App
- CSS Modules
- Vercel (хостинг + аналитика)
- Google Sheets + Apps Script (источник данных)

## Быстрый старт

### 1. Клонирование

```bash
git clone https://github.com/ruslancheg18/calendar.git
cd calendar
```

### 2. Установка зависимостей

```bash
npm install
# или
pnpm install
```

### 3. Переменные окружения

Создайте файл `.env.local`:

```env
REACT_APP_EXCEL_APP_KEY=ваш_ключ_google_apps_script
```

### 4. Запуск

```bash
npm start
```

Приложение откроется на [http://localhost:3000](http://localhost:3000).

## Скрипты

| Команда              | Описание                    |
|----------------------|-----------------------------|
| `npm start`          | Запуск dev-сервера          |
| `npm run build`      | Сборка для production       |
| `npm test`           | Запуск тестов               |
| `npm run lint:fix`  | Исправление ошибок ESLint   |

## Структура проекта

```
src/
├── components/          # UI-компоненты
│   ├── Card/            # Карточка события
│   ├── EventsGroup/     # Группа событий месяца
│   └── SettingsPanel/   # Панель фильтров
├── data/                # Константы (месяцы, цвета, фильтры)
├── models/              # TypeScript-типы
├── utils/               # Утилиты и хуки
├── App.tsx              # Главный компонент
└── index.tsx            # Точка входа
```

## Источник данных

Данные загружаются из Google Sheets через Google Apps Script:

```
GET https://script.google.com/macros/s/{KEY}/exec?year=2025
```

Пример ответа:

```json
{
  "items": [
    {
      "startDate": "2025-03-10",
      "expiredDate": "2025-03-12",
      "title": "Название мероприятия",
      "location": "Место проведения",
      "responsiblePerson": "Ответственный",
      "description": "",
      "type": "id-типа"
    }
  ],
  "filterData": [
    { "id": "id-типа", "name": "Название типа" }
  ]
}
```

## Деплой

Проект настроен для деплоя на Vercel.

1. Подключите репозиторий к Vercel
2. Добавьте переменные окружения:
   - `REACT_APP_EXCEL_APP_KEY`
   - `VERCEL_ANALYTICS_ID` (опционально)
3. Деплой происходит автоматически при пуше в `main`

## Лицензия

Приватный проект.
