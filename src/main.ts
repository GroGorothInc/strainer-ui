import './main.scss'
import {fetchCocktails} from "./api/httpClient.ts";
import {createCocktailCard} from "./cocktailstList/renddercocktails.ts";
import { cocktailsList, cocktailsError } from './constants/constants.ts';

const showCocktails = async () => {
    try {
        const cocktails = await fetchCocktails('/cocktails.json')
        const cards = cocktails.map(createCocktailCard);
        cocktailsList?.replaceChildren(...cards);
    } catch (error) {
        console.error(error)

        if (cocktailsError) {
            cocktailsError.textContent = 'не удалось загрзить коктейли'
        }
    }
}
await showCocktails()



