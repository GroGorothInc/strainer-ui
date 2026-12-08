import {createElement} from '../lib/utilits.ts';

type CocktailCardData = {
    name: string;
    imageUrl: string;
    tags: string[];
    ingredients: { name: string; amount: number; unit: string }[];
};

export function createCocktailCard(cocktail: CocktailCardData): HTMLLIElement {
    const card = createElement('li', {
        attributes: {class: 'cocktails__list-item'},
    });
    const image = createElement('img', {
        attributes: {class: 'cocktails__list-image', src: cocktail.imageUrl, alt: ''},
    });
    const information = createElement('div', {
        attributes: {class: 'cocktails__list-information'},
    });
    const title = createElement('h2', {
        attributes: {class: 'cocktails__list-title'},
        textContent: cocktail.name,
    });

    const tags = createElement('div', {
        attributes: {class: 'cocktails__list-tags'},
    });
    for (const tag of cocktail.tags) {
        tags.append(createElement('span', {textContent: tag}));
    }

    const details = createElement('details', {
        attributes: {class: 'cocktails__list-details'},
    });
    const summary = createElement('summary', {
        attributes: {class: 'cocktails__list-details-title'},
        textContent: 'Состав',
    });
    const ingredients = createElement('ul', {
        attributes: {class: 'cocktails__list-details-list'},
    });
    for (const ingredient of cocktail.ingredients) {
        ingredients.append(createElement('li', {
            attributes: {class: 'cocktails__list-details-list-item'},
            textContent: `${ingredient.name} — ${ingredient.amount} ${ingredient.unit}`,
        }));
    }

    details.append(summary, ingredients);
    information.append(title, tags, details);
    card.append(image, information);
    return card;
}
