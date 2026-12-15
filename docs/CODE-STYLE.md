# Strainer UI — Code Style

Соглашения по написанию кода на TypeScript. Примеры иллюстрируют правила и не определяют контракт API.

## TypeScript и типы

- Используй `interface` для описания объектов, `type` — для объединений, пересечений и псевдонимов типов.
- Полагайся на вывод типов, если тип очевиден из значения.
- Избегай `any`. Для неизвестных данных используй `unknown` с последующей проверкой типа.
- Предпочитай сужение типов. Используй утверждения типов через `as` и оператор ненулевого значения `!` только при наличии обоснования.
- Для фиксированного набора значений используй объединение литералов вместо `enum`.
- Используй `?`, если свойство может отсутствовать, и `null`, если отсутствие значения предусмотрено моделью данных.
- Не дублируй существующие типы. Для производных типов используй `Pick`, `Omit`, `Partial` и другие утилитарные типы, когда это упрощает код.

```ts
type Taste = "refreshing" | "sweet" | "sour" | "bitter";

interface Cocktail {
  id: number;
  name: string;
  tastes: Taste[];
  description?: string;
}
```

### Discriminated unions

Если набор доступных полей зависит от состояния или вида объекта, используй объединение типов с общим полем-дискриминатором.

```ts
type CatalogState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; cocktails: Cocktail[] }
  | { status: "error"; message: string };
```

## Импорты и экспорты

- Предпочитай именованные экспорты и импорты.
- Импортируй типы отдельно через `import type`.
- Используй относительные пути без расширения `.ts`.
- Импортируй зависимости напрямую из модулей.
- Избегай циклических зависимостей.
- Сначала импортируй внешние зависимости, затем внутренние модули проекта и в конце типы. Разделяй группы пустой строкой.

```ts
import { fetchCocktails } from "../cocktail/data";
import { renderCard } from "./card";

import type { Cocktail } from "../cocktail/types";
```

## Именование

- Используй английский язык для идентификаторов.
- Переменные и функции именуй в `camelCase`.
- Типы и интерфейсы именуй в `PascalCase` без префиксов `I` и `T`.
- Константы уровня модуля с заранее известными значениями именуй в `UPPER_SNAKE_CASE`.
- Имена булевых переменных начинай с `is`, `has`, `can` или `should`.
- Название функции начинай с глагола, описывающего действие.
- Коллекции называй во множественном числе.
- Избегай неочевидных сокращений.
- Для одинаковых сущностей используй одинаковые названия во всём проекте.

```ts
const MAX_COCKTAILS_PER_PAGE = 20;

const cocktails: Cocktail[] = [];
const isLoading = false;
const hasIngredients = true;
```

### Префиксы функций

| Префикс | Назначение | Пример |
| --- | --- | --- |
| `get` | Получение значения | `getCocktailById` |
| `fetch` | Запрос данных с сервера | `fetchCocktails` |
| `set` | Установка значения | `setSearchQuery` |
| `create` | Создание сущности или DOM-элемента | `createCard` |
| `render` | Отображение данных в интерфейсе | `renderCard` |
| `handle` | Обработка события | `handleSearchInput` |
| `is`, `has`, `can` | Проверка условия | `isFavorite`, `hasIngredients`, `canLoadMore` |

Используй и другие глаголы, если они точнее описывают действие, например `filterCocktails`, `sortCocktails`, `openRecipe` или `closeRecipe`.

## Функции и условия

### Ранний выход

Если продолжать работу нет смысла, выйди из функции до основной логики. Так не придётся вкладывать весь сценарий в `if`.

```ts
function openRecipe(cocktail?: Cocktail) {
  if (!cocktail) return;

  renderRecipe(cocktail);
  recipeDialog.showModal();
}
```

### Сложные условия

Если несколько проверок вместе описывают одно правило, дай ему понятное имя.

```ts
const isCatalogEmpty =
  state.status === "success" && state.cocktails.length === 0;

if (isCatalogEmpty) {
  renderEmptyState();
}
```

### Вложенные тернарные операторы

Избегай вложенных тернарных операторов. Если важен порядок проверок, покажи его явно.

```ts
// До
const message =
  state.status === "loading"
    ? "Загрузка"
    : state.status === "error"
      ? state.message
      : "";

// После
function getStatusMessage(state: CatalogState) {
  if (state.status === "loading") return "Загрузка";
  if (state.status === "error") return state.message;

  return "";
}
```

### Ответственность функций

Одна функция решает одну логическую задачу. Разделяй получение, преобразование и отображение данных. Функция, которая управляет сценарием, задаёт порядок этих действий.

```ts
const cocktails = await fetchCocktails();
const results = filterCocktails(cocktails, query);

renderCatalog(results);
```

### Неочевидные значения

Выноси числовые и строковые значения в константы, если по месту использования непонятно их назначение. Для величин указывай единицы измерения в имени.

```ts
const SEARCH_DEBOUNCE_MS = 300;

window.setTimeout(runSearch, SEARCH_DEBOUNCE_MS);
```

## Асинхронный код и обработка ошибок

- Предпочитай `async/await` цепочкам `.then()` и `.catch()`.
- Независимые запросы выполняй параллельно через `Promise.all()`, если необходимы все результаты.
- Проверяй структуру данных, полученных от API.
- Обрабатывай ошибки на том уровне, где можно принять решение о дальнейших действиях.
- Не показывай пользователю технические сообщения об ошибках.
- Используй `finally` для очистки, которая нужна при любом исходе запроса. Если состояние загрузки сменяется на `success` или `error`, отдельно сбрасывать его не нужно.

### Получение данных

```ts
async function fetchCocktails(): Promise<Cocktail[]> {
  const response = await fetch("/api/cocktails");

  if (!response.ok) {
    throw new Error(`Ошибка загрузки коктейлей: ${response.status}`);
  }

  const data: unknown = await response.json();

  return parseCocktails(data);
}
```

### Обработка ошибок

```ts
async function loadCatalog() {
  setCatalogState({ status: "loading" });

  try {
    const cocktails = await fetchCocktails();

    setCatalogState({ status: "success", cocktails });
  } catch (error) {
    console.error(error);
    setCatalogState({ status: "error", message: "Не удалось загрузить каталог" });
  }
}
```
