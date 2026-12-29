const BASE_URL = 'https://www.themealdb.com/api/json/v1/1'

function toRecipe(meal) {
  return {
    id: meal.idMeal,
    name: meal.strMeal,
    image: meal.strMealThumb,
    category: meal.strCategory,
    area: meal.strArea,
  }
}

export async function searchRecipes(query) {
  const response = await fetch(`${BASE_URL}/search.php?s=${query}`)
  if (!response.ok) throw new Error('Request failed')
  const data = await response.json()
  // Some API records are placeholders and have no photo. Keep them out of
  // search results so recipe cards always have an actual image to show.
  const meals = (data.meals || []).filter((meal) => meal.strMealThumb?.trim())
  return meals.map(toRecipe)
}

export async function getRecipe(id) {
  const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`)
  if (!response.ok) throw new Error('Request failed')
  const data = await response.json()
  if (!data.meals) throw new Error('Recipe not found')

  const meal = data.meals[0]
  const ingredients = []
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]
    if (name && name.trim()) ingredients.push(name.trim())
  }

  return {
    ...toRecipe(meal),
    ingredients,
    instructions: meal.strInstructions,
    video: meal.strYoutube,
  }
}
