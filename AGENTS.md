# AGENTS.md — Контекст проекта Calendar

## О проекте

**Название:** Календарь мероприятий КИР «Медвежий двор»  
**Репозиторий:** https://github.com/ruslancheg18/calendar  
**Назначение:** Веб-приложение для отображения календаря мероприятий клубного объединения / ролевого сообщества «Медвежий двор» (КИР).

Приложение показывает события, сгруппированные по месяцам, с возможностью фильтрации по типу и управления видимостью прошедших мероприятий.

## Технологический стек

| Слой              | Технология                          |
|-------------------|-------------------------------------|
| Frontend          | React 18 + TypeScript               |
| Сборка            | Create React App (`react-scripts`)  |
| Стили             | CSS Modules + classnames            |
| Аналитика         | Vercel Analytics                    |
| Данные            | Google Apps Script (из Google Sheets) |
| Деплой            | Vercel                              |
| Пакетный менеджер | npm / pnpm (есть оба lock-файла)    |

## Архитектура

```
src/
├── App.tsx                 # Корневой компонент, загрузка данных, фильтрация
├── index.tsx               # Точка входа
├── index.css               # Глобальные стили
├── App.module.css
├── components/
│   ├── Card/               # Карточка одного события
│   ├── EventsGroup/        # Группа событий одного месяца
│   └── SettingsPanel/      # Фильтры (тип события + показ прошедших)
├── data/
│   └── index.ts            # Константы: MONTHS, COLORS, фильтры
├── models/
│   └── eventModel.ts       # Типы EventModel, EventType и т.д.
└── utils/
    ├── index.ts            # Логика группировки, фильтрации, дат
    └── useShownFinishedEvents.ts  # Хук + localStorage для настройки
```

## Источник данных

Данные загружаются с Google Apps Script:

```
https://script.google.com/macros/s/${REACT_APP_EXCEL_APP_KEY}/exec?year=YYYY
```

Ответ API:
```ts
{
  items: EventModel[];
  filterData: EventType[];
}
```

### Модель события (`EventModel`)

```ts
{
  startDate: string;        // дата начала (может быть пустой)
  expiredDate: string;      // дата окончания
  title: string;
  location: string;
  responsiblePerson: string;
  description: string;
  type: string;             // id типа события
}
```

## Ключевые особенности

- Год берётся из query-параметра `?year=YYYY` или текущего года
- События группируются по месяцу `expiredDate`
- Типы событий получают цвета из предопределённого массива `COLORS`
- Прошедшие события можно скрывать/показывать (состояние в `localStorage`)
- Фильтр «Не запланировано» показывает события без типа
- Интерфейс полностью на русском языке

## Переменные окружения

| Переменная                    | Описание                          |
|-------------------------------|-----------------------------------|
| `REACT_APP_EXCEL_APP_KEY`     | Ключ Google Apps Script           |
| `REACT_APP_VERCEL_ANALYTICS_ID` | ID аналитики Vercel             |

Файл: `.env.production`

## Команды

```bash
npm start          # dev-сервер
npm run build      # production-сборка
npm test           # тесты
npm run lint:fix  # eslint --fix
```

## Важные замечания для агентов

1. **Не используй Tailwind в компонентах** — хотя `tailwind.config.js` есть, стили написаны на CSS Modules.
2. **Данные приходят только с бэкенда Google Script** — локальных моков нет.
3. **Даты парсятся через `new Date()`** и форматируются локалью `ru-RU`.
4. **Состояние фильтра прошедших событий** хранится в `localStorage` под ключом `isShownFinishedEvents`.
5. При изменении логики фильтрации обязательно обновляй `setVisibilityForEvents` и `getIsShown`.
6. Компоненты используют `dangerouslySetInnerHTML` для заголовков (HTML-сущности).
