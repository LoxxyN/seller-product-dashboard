# Seller Product Dashboard

B2B-кабинет продавца: список товаров, фильтры, аналитика и JSON-сервер в качестве мок-API. Фронтенд собирается Vite и отдаётся через Nginx, а API разворачивается отдельным контейнером на `json-server`.

---

## Стек

| Слой                  | Инструмент                               |
| --------------------- | ---------------------------------------- |
| Фреймворк             | React 19 + TypeScript                    |
| Сборка                | Vite                                     |
| UI-кит                | HeroUI v3 (React Aria + Tailwind CSS v4) |
| Маршрутизация         | React Router                             |
| Серверное состояние   | TanStack Query                           |
| Таблица               | TanStack Table + TanStack Virtual        |
| Графики               | Recharts                                 |
| Линтер / Форматтер    | Oxlint / Oxfmt                           |
| Мок-API               | json-server (порт 3000)                  |
| Producción-веб-сервер | Nginx (статика + прокси `/api`)          |
| Контейнеризация       | Docker + Docker Compose                  |

---

## Структура проекта

```
seller-product-dashboard/
├── Dockerfile               # 멀тистейдж: node (vite build) → nginx (статика)
├── Dockerfile.api           # образ json-server
├── docker-compose.yml       # два сервиса: web + api в одной сети
├── nginx.conf               # конфиг Nginx: статика + прокси /api → api:3000
├── db.json                  # данные для json-server (товары)
├── package.json             # скрипты и зависимости
├── vite.config.ts           # конфиг Vite + dev-прокси /api → localhost:3000
├── .env.example             # пример переменных окружения
├── .dockerignore            # что не попадает в контекст сборки
├── src/
│   ├── app/                 # роутер, провайдеры, глобальные стили
│   ├── pages/               # страницы (products-page, layout и др.)
│   └── shared/              # shared UI, lib, роутер
└── public/
```

---

## Локальная разработка (без Docker)

1. Установите зависимости:

```bash
npm ci
```

2. Запустите json-server и Vite параллельно:

```bash
npm run dev
```

- Vite: `http://localhost:5173`
- json-server: `http://localhost:3000`
- В dev режиме `/api` проксируется на `localhost:3000` через `vite.config.ts`.

3. Доступные скрипты:

```bash
npm run client   # только vite
npm run server   # только json-server
npm run build    # tsc -b && vite build
npm run lint     # oxlint
npm run fmt      # oxfmt
npm run preview  # предпросмотр продакшн-сборки
```

---

## Запуск через Docker Compose

### 1. Подготовка

Скопируйте пример переменных окружения:

```bash
cp .env.example .env
```

Отредактируйте `.env` при необходимости (порт на хосте и т.д.).

### 2. Запуск

```bash
docker compose up --build -d
```

- `--build` — пересобрать образы (обязательно при первом запуске и после изменений в `Dockerfile`).
- `-d` — запустить в фоне (detached).

### 3. Проверить

Откройте в браузере:

| Сервис                     | Адрес                                |
| -------------------------- | ------------------------------------ |
| Фронтенд (Nginx)           | `http://localhost:8080`              |
| API через Nginx-прокси     | `http://localhost:8080/api/products` |
| API (json-server) напрямую | `http://localhost:3000/products`     |

Логи:

```bash
docker compose logs -f web   # фронтенд
docker compose logs -f api   # json-server
docker compose ps            # статус контейнеров
```

### 4. Остановить

```bash
docker compose down
```

---

## Переменные окружения

| Переменная     | Где используется              | Описание                                                      |
| -------------- | ----------------------------- | ------------------------------------------------------------- |
| `WEB_PORT`     | `.env`, `docker-compose.yml`  | Порт на хосте для фронтенда (по умолчанию `8080`)             |
| `VITE_API_URL` | `vite.config.ts` / build args | Базовый URL API для фронтенда (в Docker вшивается при сборке) |

---

## Docker: ключевые моменты

- **Мультистейджная сборка** (`Dockerfile`): первая стадия `client` на `node:22-alpine` собирает статику через `vite build`, вторая стадия `nginx` на `nginx:1.27-alpine` отдаёт только готовый `dist`.
- **Сеть**: оба контейнера (`web`, `api`) в одной bridge-сети `app-net`. Nginx проксирует `/api/*` на `http://api:3000/` — CORS не нужен, так как браузер обращается к одному origin.
- **json-server**: запускается с `--host 0.0.0.0`, чтобы быть доступным из контейнера Nginx по имени сервиса `api`.
- **`db.json`**: пробрасывается томом `./db.json:/app/db.json:ro`, чтобы править данные без пересборки образа API.
