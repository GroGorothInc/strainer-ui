# Как разложить HTML, Sass и TypeScript по файлам

Для первой страницы `strainer-ui` оставьте разметку шапки и hero в корневом `index.html`, а стили выносите по мере реализации секций. Сейчас `index.html` уже подключает `src/main.ts`, который импортирует `src/main.scss`. Vite использует корневой HTML как точку входа и обрабатывает ссылки на ресурсы в его разметке. [Точка входа проекта](../index.html), [`src/main.ts`](../src/main.ts), [HTML в Vite](https://vite.dev/guide/features.html#html).

## План структуры frontend до MVP

Сейчас `index.html` служит единственной точкой входа. В нём размещаются шапка, hero, список коктейлей и шаблон карточки. Конфиги инструментов лежат в корне проекта. Файлы с пометкой «позже» появятся вместе со страницей коктейля.

```text
strainer-ui/
├── .gitignore
├── .prettierignore
├── .prettierrc
├── eslint.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts           # позже: точки входа каталога и страницы коктейля
├── index.html               # разметка страницы каталога
├── cocktail/
│   └── index.html           # позже: разметка страницы коктейля
├── design/
│   └── tokens.css           # дизайн-токены, которые импортирует приложение
├── public/
│   └── favicon.svg
└── src/
    ├── main.ts              # точка входа TypeScript для каталога
    ├── main.scss            # подключение стилей каталога
    ├── catalog/
    │   ├── catalog.ts       # загрузка и отображение списка
    │   └── card.ts          # заполнение шаблона карточки
    ├── cocktail/
    │   ├── page.ts          # позже: загрузка рецепта по id из URL
    │   └── recipe.ts        # позже: отображение рецепта
    └── styles/
        ├── _base.scss       # базовые стили
        ├── _header.scss     # шапка
        ├── _hero.scss       # первый экран
        ├── _catalog.scss    # сетка и карточки
        ├── _footer.scss     # подвал
        └── _recipe.scss     # позже: стили рецепта
```

Модули в `src/catalog/` и стили hero, каталога и подвала пока заготовлены. Подключайте каждый файл по мере реализации соответствующей части страницы.

## Когда понадобятся отдельные HTML-файлы

Если одна и та же разметка понадобится на нескольких страницах, сборка может подставлять общий фрагмент через Vite-хук `transformIndexHtml`. Импорт `./header.html?raw` возвращает строку, которую пришлось бы вставлять в DOM из клиентского кода. Для повторяемой разметки внутри одной страницы можно использовать `<template>` и клонировать его содержимое по мере необходимости. [HTML-хук Vite](https://vite.dev/guide/api-plugin.html#transformindexhtml), [импорт строк в Vite](https://vite.dev/guide/assets.html#importing-asset-as-string), [`<template>` в стандарте HTML](https://html.spec.whatwg.org/multipage/scripting.html#the-template-element).
