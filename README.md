# IT Nokady

Фронтенд сайта IT-академии на **Next.js** (App Router) + React + Tailwind CSS.

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Скрипты

- `npm run dev` — режим разработки
- `npm run build` — production-сборка
- `npm run start` — запуск собранного приложения
- `npm run lint` — ESLint

## Переменные окружения

Заявки уходят письмом через Яндекс Почту. Настройки лежат в `.env` (файл не коммитится):

```env
YANDEX_USER=ваш@yandex.ru
YANDEX_APP_PASSWORD=пароль_приложения
YANDEX_SMTP_HOST=smtp.yandex.ru
YANDEX_SMTP_PORT=465
MAIL_TO=manager.itea@gmail.com,iteahr.manager@gmail.com
MAIL_FROM_NAME=IT Nokady
```

`YANDEX_APP_PASSWORD` — пароль приложения Яндекс ID, не пароль от аккаунта. После изменения `.env` перезапустите `npm run dev`.
