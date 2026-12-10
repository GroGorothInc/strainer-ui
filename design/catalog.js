const originalDrinks = [
  {
    id: "margarita",
    name: "Маргарита",
    base: "Текила",
    photo: "margarita-catalog.png",
    widePhoto: "margarita-wide.png",
    tastes: ["Освежающий", "Кислый"],
    aliases: "трипл-сек",
    ingredients: [
      "Текила — 50 мл",
      "Лаймовый сок — 25 мл",
      "Апельсиновый ликёр — 15 мл",
      "Соль — для бокала",
    ],
    description: "Яркий лайм, апельсиновая нота и соляной ободок.",
    glass: "Маргарита",
    method: "Шейк",
    steps: [
      "Охлади бокал, пока отмеряешь ингредиенты.",
      "Насыпь соль на блюдце. Смочи край бокала долькой лайма и окуни его в соль.",
      "Влей в шейкер текилу, лаймовый сок и апельсиновый ликёр.",
      "Добавь лёд, закрой шейкер и энергично встряхни.",
      "Процеди коктейль в охлаждённый бокал.",
      "Укрась долькой лайма и подавай.",
    ],
  },
  {
    id: "mojito",
    name: "Мохито",
    base: "Ром",
    photo: "mojito-catalog.png",
    widePhoto: "mojito-wide.png",
    tastes: ["Освежающий", "Цитрусовый", "Кислый", "Лёгкий"],
    ingredients: [
      "Светлый ром — 45 мл",
      "Лаймовый сок — 20 мл",
      "Мята — 6 листьев",
      "Сахар — 2 ч. л.",
      "Содовая — долить",
    ],
    description: "Светлый ром с мятой, лаймом и содовой.",
    glass: "Хайбол",
    method: "Билд",
    steps: [
      "Положи мяту и сахар в бокал, добавь лаймовый сок и слегка придави листья.",
      "Наполни бокал льдом и влей ром.",
      "Долей содовую и аккуратно перемешай.",
    ],
  },
  {
    id: "old-fashioned",
    name: "Олд фэшн",
    base: "Виски",
    photo: "old-fashioned-catalog.png",
    widePhoto: "old-fashioned-wide.png",
    tastes: ["Горький", "Крепкий"],
    ingredients: [
      "Бурбон — 45 мл",
      "Ангостура — 2 дэша",
      "Сахар — 1 кубик",
      "Вода — несколько капель",
      "Апельсиновая цедра",
    ],
    description: "Бурбон с пряной горчинкой и ароматом апельсиновой цедры.",
    glass: "Рокс",
    method: "Билд",
    steps: [
      "Положи в бокал кубик сахара. Добавь ангостуру и несколько капель воды.",
      "Разотри сахар до растворения, затем добавь лёд и бурбон.",
      "Перемешай барной ложкой. Выжми масла из цедры над бокалом и положи её в коктейль.",
    ],
  },
  {
    id: "gin-tonic",
    name: "Джин-тоник",
    base: "Джин",
    photo: "gin-tonic.png",
    tastes: ["Освежающий", "Горький"],
    ingredients: [
      "Джин — 50 мл",
      "Тоник — 100 мл",
      "Лайм или лимон — для подачи",
    ],
    description: "Джин с сухой горчинкой тоника и свежим цитрусом.",
    glass: "Копа",
    method: "Билд",
    steps: [
      "Наполни бокал льдом.",
      "Влей джин и охлаждённый тоник, аккуратно перемешай.",
      "Добавь дольку лайма или лимона.",
    ],
  },
  {
    id: "negroni",
    name: "Негрони",
    base: "Джин",
    photo: "negroni.png",
    tastes: ["Горький", "Травяной"],
    ingredients: [
      "Джин — 30 мл",
      "Кампари — 30 мл",
      "Красный вермут — 30 мл",
      "Апельсиновая цедра",
    ],
    description: "Джин, кампари и красный вермут с апельсиновым ароматом.",
    glass: "Рокс",
    method: "Билд",
    steps: [
      "Охлади бокал и наполни его льдом.",
      "Влей джин, кампари и вермут. Аккуратно перемешай.",
      "Выжми масла из апельсиновой цедры над коктейлем и положи её в бокал.",
    ],
  },
  {
    id: "espresso",
    name: "Эспрессо мартини",
    base: "Водка",
    photo: "espresso-catalog.png",
    tastes: ["Сладкий", "Кофейный"],
    ingredients: [
      "Водка — 50 мл",
      "Кофейный ликёр — 30 мл",
      "Эспрессо — 30 мл",
      "Кофейные зёрна — для подачи",
    ],
    description: "Эспрессо и кофейный ликёр с плотной пенкой.",
    glass: "Купе",
    method: "Шейк",
    steps: [
      "Охлади бокал и приготовь эспрессо.",
      "Влей водку, кофейный ликёр и эспрессо в шейкер со льдом. Энергично встряхни.",
      "Процеди в охлаждённый бокал и выложи кофейные зёрна на пенку.",
    ],
  },
];

const drinks = [
  ...originalDrinks,
  ...Array.from({ length: 20 }, (_, index) => {
    const drink = originalDrinks[index % originalDrinks.length];
    return { ...drink, id: drink.id + "-copy-" + (index + 1) };
  }),
];

const query = document.querySelector("#query");
const spirit = document.querySelector("#spirit");
const sort = document.querySelector("#sort");
const grid = document.querySelector("#card-grid");
const template = document.querySelector("#card-template");
const count = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const chooseTaste = document.querySelector("#choose-taste");
const picker = document.querySelector("#taste-picker");
const tasteButtons = [...picker.querySelectorAll("button")];
const activeFilters = document.querySelector("#active-filters");
const clearTaste = document.querySelector("#clear-taste");
const recipeDialog = document.querySelector("#recipe-dialog");
const recipeView = recipeDialog.querySelector(".recipe-view");
let selectedTaste = "";

const bookmarkKey = "strainer.bookmarks";
function readBookmarks() {
  try {
    const stored = JSON.parse(localStorage.getItem(bookmarkKey) || "[]");
    return new Set(Array.isArray(stored) ? stored : []);
  } catch {
    return new Set();
  }
}
const saved = readBookmarks();

function updateBookmark(button, drink) {
  const isSaved = saved.has(drink.id);
  button.setAttribute("aria-pressed", String(isSaved));
  button.setAttribute(
    "aria-label",
    (isSaved ? "Убрать из избранного" : "В избранное") + " — " + drink.name,
  );
}

function openRecipe(drink) {
  const photo = recipeDialog.querySelector(".recipe-photo");
  const image = document.createElement("img");
  image.alt = "";
  if (drink.widePhoto) {
    const source = document.createElement("source");
    source.media = "(max-width: 767px)";
    source.srcset = "assets/" + drink.widePhoto;
    photo.replaceChildren(source, image);
  } else {
    photo.replaceChildren(image);
  }
  image.src = "assets/" + drink.photo;
  recipeDialog.querySelector("#recipe-title").textContent = drink.name;
  recipeDialog.querySelector(".recipe-description").textContent =
    drink.description;
  recipeDialog.querySelector("#recipe-glass").textContent = drink.glass;
  recipeDialog.querySelector("#recipe-method").textContent = drink.method;

  const ingredients = drink.ingredients.map((ingredient) => {
    const [name, amount] = ingredient.split(" — ");
    const item = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = name;
    item.append(label);
    if (amount) {
      const measure = document.createElement("span");
      measure.textContent = amount;
      item.append(measure);
    }
    return item;
  });
  recipeDialog
    .querySelector(".recipe-ingredients")
    .replaceChildren(...ingredients);

  const steps = drink.steps.map((step) => {
    const item = document.createElement("li");
    item.textContent = step;
    return item;
  });
  recipeDialog.querySelector(".recipe-steps").replaceChildren(...steps);
  recipeDialog.showModal();
  recipeView.scrollTop = 0;
}

function buildCard(drink) {
  const card = template.content.firstElementChild.cloneNode(true);
  const image = card.querySelector("img");
  if (drink.widePhoto) {
    const source = document.createElement("source");
    source.media = "(min-width: 1200px)";
    source.srcset = "assets/" + drink.widePhoto;
    image.before(source);
  }
  image.src = "assets/" + drink.photo;
  const title = card.querySelector(".card-title");
  title.textContent = drink.name;
  title.addEventListener("click", () => openRecipe(drink));

  const tasteList = card.querySelector(".card-tastes");
  drink.tastes.forEach((taste, index) => {
    if (index) tasteList.append(" ");
    const label = document.createElement("span");
    label.textContent = index ? "· " + taste : taste;
    tasteList.append(label);
  });

  const bookmark = card.querySelector(".bookmark");
  updateBookmark(bookmark, drink);
  bookmark.addEventListener("click", () => {
    if (saved.has(drink.id)) saved.delete(drink.id);
    else saved.add(drink.id);
    try {
      localStorage.setItem(bookmarkKey, JSON.stringify([...saved]));
    } catch {
      // При недоступном хранилище изменения закладок действуют до перезагрузки страницы.
    }
    updateBookmark(bookmark, drink);
  });

  const recipe = card.querySelector(".recipe-toggle");
  const ingredients = card.querySelector(".ingredients");
  ingredients.id = "ingredients-" + drink.id;
  recipe.setAttribute("aria-controls", ingredients.id);

  drink.ingredients.forEach((ingredient) => {
    const line = document.createElement("li");
    line.textContent = ingredient;
    ingredients.append(line);
  });

  function showIngredients(isOpen) {
    recipe.setAttribute("aria-expanded", String(isOpen));
    ingredients.hidden = !isOpen;
  }

  showIngredients(drink.id === "margarita");
  recipe.addEventListener("click", () => showIngredients(ingredients.hidden));
  return card;
}

const cards = new Map(drinks.map((drink) => [drink.id, buildCard(drink)]));
const normalize = (value) => value.toLocaleLowerCase("ru").replaceAll("ё", "е");

function renderCatalog() {
  const terms = normalize(query.value.trim()).split(/\s+/).filter(Boolean);
  const matches = drinks.filter((drink) => {
    const searchable = normalize(
      [drink.name, drink.aliases, ...drink.ingredients].join(" "),
    );
    return (
      (!spirit.value || spirit.value === drink.base) &&
      (!selectedTaste || drink.tastes.includes(selectedTaste)) &&
      terms.every((term) => searchable.includes(term))
    );
  });

  if (sort.value === "name") {
    matches.sort((first, second) =>
      first.name.localeCompare(second.name, "ru"),
    );
  }
  grid.replaceChildren(...matches.map((drink) => cards.get(drink.id)));
  emptyState.hidden = matches.length > 0;
  count.textContent = "Коктейли · " + matches.length;
}

function showTastePicker(isOpen) {
  picker.hidden = !isOpen;
  chooseTaste.setAttribute("aria-expanded", String(isOpen));
}

function setTaste(taste) {
  selectedTaste = taste;
  tasteButtons.forEach((button) =>
    button.setAttribute("aria-pressed", String(button.textContent === taste)),
  );
  activeFilters.hidden = !taste;
  clearTaste.textContent = taste + " ×";
  clearTaste.setAttribute("aria-label", "Снять фильтр «" + taste + "»");
  renderCatalog();
}

chooseTaste.addEventListener("click", () => {
  const isOpening = picker.hidden;
  showTastePicker(isOpening);
  if (isOpening)
    (
      tasteButtons.find((button) => button.textContent === selectedTaste) ||
      tasteButtons[0]
    ).focus();
});

picker.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    showTastePicker(false);
    chooseTaste.focus();
  }
});

tasteButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setTaste(button.textContent);
    showTastePicker(false);
    clearTaste.focus();
  });
});
clearTaste.addEventListener("click", () => {
  setTaste("");
  chooseTaste.focus();
});
query.addEventListener("input", renderCatalog);
spirit.addEventListener("change", renderCatalog);
sort.addEventListener("change", renderCatalog);
document.querySelector("#reset-search").addEventListener("click", () => {
  query.value = "";
  spirit.value = "";
  setTaste("");
  query.focus();
});
renderCatalog();
