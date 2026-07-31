# Панель визуализации данных

SPA для визуализации числовых параметров: ручной ввод через форму или импорт CSV,
реактивный график ApexCharts, светлая/тёмная тема и глобальный сервис ошибок.

## Стек

| Задача | Решение |
| --- | --- |
| Сборка | Vite + React 19 |
| Типизация | TypeScript, `strict: true`, без `any` |
| Стили | styled-components + `ThemeProvider` |
| Глобальное состояние | Zustand |
| Формы и валидация | React Hook Form |
| Графики | ApexCharts (`react-apexcharts`) |
| Линтинг | ESLint (flat config, `typescript-eslint` strict + type-checked) |

## Архитектура — Feature-Sliced Design

```
src/
├── app/                       # провайдеры, глобальные стили, корневой компонент
│   ├── providers/             # AppThemeProvider, ErrorServiceProvider
│   └── styles/                # GlobalStyle
├── pages/
│   └── dashboard/             # страница-дашборд (двухколоночный layout)
├── widgets/
│   ├── app-header/            # заголовок + переключатель темы
│   ├── data-form-panel/       # левая колонка: форма + импорт CSV
│   └── chart-panel/           # правая колонка: график + список записей
├── features/
│   ├── add-chart-entry/       # форма RHF и её валидация
│   ├── import-csv/            # загрузка и парсинг CSV
│   ├── manage-chart-data/     # удаление записи, очистка всех данных
│   ├── select-chart-type/     # выбор типа графика
│   └── toggle-theme/          # стор темы + переключатель
├── entities/
│   └── chart-entry/           # ChartEntry, Zustand-стор, селекторы
└── shared/
    ├── config/theme/          # темы, типизация DefaultTheme
    ├── lib/error-service/     # контракт ErrorService + контекст
    ├── lib/uid/               # генерация идентификаторов
    └── ui/                    # Button, Field, Panel, SegmentedControl, Toast
```

Правило импортов (слой видит только нижележащие слои) вынесено в ESLint —
см. `layerBoundaries` в [eslint.config.js](eslint.config.js).

## Ключевые типы

```ts
// entities/chart-entry
interface ChartEntry {
  id: string
  createdAt: number
  parameter1: number
  parameter2: number
  parameter3: number
}

interface ChartState {
  data: ChartEntry[]
  error: string | null
  addEntry: (entry: ChartEntry) => void
  addEntries: (entries: readonly ChartEntry[]) => void
  removeEntry: (id: string) => void
  clearData: () => void
  setError: (message: string) => void
  clearError: () => void
}

// features/add-chart-entry
interface ChartFormValues {
  parameter1: number
  parameter2: number
  parameter3: number
}

// features/import-csv
type ParsedCSVRow = {
  parameter1: number
  parameter2: number
  parameter3: number
}

// shared/lib/error-service
interface ErrorService {
  handleError: (message: string) => void
  clearError: () => void
}
```

Все селекторы стора типизированы явно (`entities/chart-entry/model/selectors.ts`),
тема типизирована через расширение `DefaultTheme` в
`shared/config/theme/styled.d.ts`.

## Функциональность

- **Форма** — три числовых поля и кнопка «Добавить данные». Валидация: обязательность,
  только числа, диапазон **от −1000 до 1000**.
- **График** — три серии (по одной на параметр), реактивно обновляется из стора.
  Переключение типа: линейный / столбчатый / областной.
- **CSV-импорт** — три числовые колонки, заголовок необязателен, поддерживаются
  разделители `,` `;` `\t` и BOM. Некорректные строки пропускаются, а не ломают импорт:
  о них сообщает toast. Кнопка «Скачать шаблон» отдаёт пример файла.
- **Управление данными** — удаление отдельной записи и очистка всех данных.
- **Темы** — светлая и тёмная, выбор сохраняется в `localStorage`, по умолчанию берётся
  системная схема.
- **Сервис ошибок** — `ErrorServiceProvider` подписан на `error` в Zustand-сторе через
  `useChartStore.subscribe` и показывает toast на каждое новое сообщение.

### Пример CSV

```csv
parameter1,parameter2,parameter3
10,20,30
-5,42.5,17
```

## Запуск

```bash
npm install
npm run dev
```

| Команда | Действие |
| --- | --- |
| `npm run dev` | дев-сервер |
| `npm run build` | типизация + продакшен-сборка |
| `npm run lint` | ESLint |
| `npm run typecheck` | только проверка типов |
| `npm run preview` | локальный просмотр сборки |

## Деплой

Пуш в `main` запускает workflow [`deploy.yml`](.github/workflows/deploy.yml):
lint → build → публикация `dist` на GitHub Pages.

В настройках репозитория должно быть выбрано **Settings → Pages → Source: GitHub Actions**.
Базовый путь задан в `vite.config.ts` (`base: '/chart-dashboard/'`) и должен совпадать
с именем репозитория.
