# Strainer UI

Frontend русскоязычного каталога коктейлей Strainer. В проекте используются HTML, SCSS и TypeScript. Vite запускает сервер разработки и собирает приложение.

## Требования

- Node.js 22.13 или новее в ветке 22.x либо Node.js 24 и новее. Проект проверен на Node.js 26.14.0.
- npm, который устанавливается вместе с Node.js.

## Установка и запуск

В корне репозитория установите зависимости по `package-lock.json`.

```bash
npm ci
```

Запустите сервер разработки.

```bash
npm run dev
```

Откройте адрес, который Vite выведет в терминале. По умолчанию это `http://localhost:5173/`. В браузере появится стартовая страница с заголовком «Strainer». Чтобы остановить сервер, нажмите `Ctrl+C` в терминале.

## Проверки

Команда `npm run lint` запускает ESLint с проверкой форматирования Prettier и правилами, которые используют типы TypeScript.

- `npm run format:check` проверяет форматирование файлов TypeScript, JavaScript, CSS, SCSS и HTML.
- `npm run format` форматирует файлы, а `npm run lint:fix` применяет исправления ESLint.

Чтобы отдельно проверить типы TypeScript, выполните команду.

```bash
npm run typecheck
```

Чтобы проверить типы и собрать приложение, выполните команду.

```bash
npm run build
```

Результат сборки появится в каталоге `dist/`.

## Работа над задачами

Задачи ведём в [GitHub Issues](https://github.com/GroGorothInc/strainer-ui/issues), а их статус отслеживаем на [доске Strainer](https://github.com/orgs/GroGorothInc/projects/1).
