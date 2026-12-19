# AGENTS.md — Контекст проекта Calendar

## О проекте

**Название:** Календарь мероприятий КИР «Медвежий двор»  
**Репозиторий:** https://github.com/ruslancheg18/calendar  
**Назначение:** Веб-приложение для отображения календаря мероприятий клубного объединения / ролевого сообщества «Медвежий двор» (КИР).

## Технологический стек

| Слой              | Технология                          |
|-------------------|-------------------------------------|
| Frontend          | React 19 + TypeScript               |
| Сборка            | Vite 8 (`@vitejs/plugin-react`)     |
| Стили             | CSS Modules + classnames            |
| Аналитика         | Vercel Analytics                    |
| Данные            | Google Apps Script (из Google Sheets) |
| Деплой            | Vercel                              |
| Пакетный менеджер | npm / pnpm                          |

## Архитектура

```
src/
├── App.tsx                 # Корневой компонент, загрузка данных, фильтрация
├── index.tsx               # Точка входа
├── index.css               # Глобальные стили
├── App.module.css
├── vite-env.d.ts           # Типы Vite + CSS modules
├── components/
│   ├── Card/
│   ├── EventsGroup/
│   └── SettingsPanel/
├── data/
├── models/
└── utils/
```

## Источник данных

```
https://script.google.com/macros/s/${import.meta.env.VITE_EXCEL_APP_KEY}/exec?year=YYYY
```

## Переменные окружения

| Переменная                 | Описание                |
|----------------------------|-------------------------|
| `VITE_EXCEL_APP_KEY`       | Ключ Google Apps Script |
| `VITE_VERCEL_ANALYTICS_ID` | ID аналитики Vercel   |

Префикс `VITE_` обязателен (вместо старого `REACT_APP_`).

## Команды

```bash
npm run dev       # dev-server
npm run build     # production build → dist/
npm run preview   # превью dist/
npm run lint:fix # eslint --fix
```

## Важные замечания для агентов

1. **Сборка — Vite**, не Create React App / react-scripts.
2. **Алиасы импортов:** `components`, `data`, `models`, `utils` → `src/...` (настроено в `vite.config.ts` и `tsconfig.json`).
3. **Env:** только `import.meta.env.VITE_*`, не `process.env`.
4. **Output directory:** `dist` (не `build`).
5. Стили — CSS Modules, не Tailwind (config может лежать, но не используется).
6. Данные только с Google Apps Script, локальных моков нет.
7. `localStorage` ключ для прошедших событий: `isShownFinishedEvents`.
