# Календарь мероприятий КИР «Медвежий двор»

Веб-приложение для просмотра календаря мероприятий клубного объединения / ролевого сообщества «Медвежий двор».

**Демо:** [calendar-weld-kappa.vercel.app](https://calendar-weld-kappa.vercel.app)

## Возможности

- Отображение мероприятий, сгруппированных по месяцам
- Фильтрация по типу мероприятия
- Возможность скрывать/показывать прошедшие события
- Выбор года через URL-параметр (`?year=2025`)
- Адаптивный интерфейс на русском языке

## Стек

- React 19 + TypeScript
- Vite 8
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
npm ci
Команда `nvm install` читает `.nvmrc` и выбирает последнюю LTS-версию Node.js. Для обновления повторите её перед сборкой. Vercel выбирает самую новую поддерживаемую версию по диапазону `engines.node`.

```
nvm install

### 3. Переменные окружения

Создайте файл `.env.local`:

```env
VITE_EXCEL_APP_KEY=ваш_ключ_google_apps_script
```

### 4. Запуск

```bash
npm run dev
```

Приложение откроется на [http://localhost:3000](http://localhost:3000).

## Скрипты

| Команда           | Описание              |
|-------------------|-------------------------|
| `npm run dev`     | Dev-server (Vite)       |
| `npm start`       | Alias для `dev`          |
| `npm run build`   | Production-сборка      |
| `npm run preview` | Превью сборки         |
| `npm run lint:fix`| ESLint --fix           |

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

## Деплой

Проект настроен для деплоя на Vercel.

1. Подключите репозиторий к Vercel
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Добавьте переменные окружения:
   - `VITE_EXCEL_APP_KEY` (или `EXCEL_APP_KEY`, если подставляется через `.env.production`)
   - `VERCEL_ANALYTICS_ID` (опционально)

## Лицензия

Приватный проект.
