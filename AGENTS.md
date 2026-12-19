# AGENTS.md — Контекст проекта Calendar

## О проекте

**Название:** Календарь мероприятий КИР «Медвежий двор»  
**Репозиторий:** https://github.com/ruslancheg18/calendar  
**Назначение:** Веб-приложение для отображения календаря мероприятий клубного объединения / ролевого сообщества «Медвежий двор» (КИР).

## Экономия контекста

- Начинай с поиска по затронутым файлам. Перечитывай код, если он изменился или нужно уточнить детали.
- Ограничивай вывод команд. Для больших логов и diff сначала смотри сводку, затем нужные фрагменты.
- Подбирай проверки по риску изменений. Для правок только текста документации обычно достаточно `git diff --check` и просмотра правок.
- При коммите и пуше проверь ветку и состав изменений. Используй результаты уже пройденных проверок, если код и окружение не менялись.
- Отвечай кратко. Сообщай результат, существенные ограничения и ссылки без пересказа команд.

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
├── App.tsx                 # Корневой компонент
├── api/events.ts           # Клиент Google Apps Script
├── hooks/useEvents.ts      # Загрузка, проверка версии и офлайн-режим
├── hooks/useEventFilters.ts # Фильтрация событий
├── storage/schedule.ts     # Кэш расписания в IndexedDB
├── index.tsx               # Точка входа
├── index.css               # Глобальные стили
├── App.module.css
├── vite-env.d.ts           # Типы Vite + CSS modules
├── components/
│   ├── Card/
│   ├── EventsGroup/
│   ├── ScheduleToast/
│   └── SettingsPanel/
├── data/
├── models/
└── utils/
```

## Источник данных

Клиент обращается к веб-приложению apps-script/Code.gs напрямую. Скрипт готовит расписание, кэширует его и вычисляет SHA-256. Настройка описана в apps-script/README.md.

## Переменные окружения

| Переменная                 | Описание                |
|----------------------------|-------------------------|
| `VITE_EXCEL_APP_KEY` | Публичный ID развёртывания Apps Script |
| `VITE_VERCEL_ANALYTICS_ID` | ID аналитики Vercel   |

## Команды

```bash
npm run dev       # dev-server
npm test          # тесты API
npm run build     # production build → dist/
npm run preview   # превью dist/
npm run lint:fix # eslint --fix
```

## Важные замечания для агентов

1. **Сборка — Vite**, не Create React App / react-scripts.
2. **Алиасы импортов:** `components`, `data`, `models`, `utils` → `src/...` (настроено в `vite.config.ts` и `tsconfig.json`).
3. В клиентском коде используй `import.meta.env.VITE_*`. Серверные секреты храни без префикса `VITE_`.
4. **Output directory:** `dist` (не `build`).
5. Стили — CSS Modules, не Tailwind (config может лежать, но не используется).
6. Данные только с Google Apps Script, локальных моков нет.
7. `localStorage` ключ для прошедших событий: `isShownFinishedEvents`.
