export async function fetchCocktails(url: string) {
    const res = await fetch(url)

    if (!res.ok) {
        throw new Error(`Не удалось загрузить коктейли (${res.status})`)
    }

    return res.json()
}