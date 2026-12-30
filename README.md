# Recipe Box

Recipe Box is a small recipe app I built with React. You can search recipes, save the ones you want to come back to, and keep a shopping list while you plan what to cook.

Recipe information comes from [TheMealDB](https://www.themealdb.com/).

## What it does

- Search for recipes by name. The search waits briefly after you stop typing before it loads results.
- Filter the current results by category.
- Open a recipe to see its ingredients and instructions.
- Save recipes and sort the saved list by name or by when they were saved.
- Add shopping-list items yourself or add all the ingredients from a recipe.
- Check off items, remove them, or clear the list.
- Switch between light and dark themes.
- Keep saved recipes, shopping-list items, and the theme after refreshing the page.

On the recipe search page, press `/` to focus the search box.

## How the app is put together

The main app keeps saved recipes and shopping-list items available across pages. Recipe search and details come from TheMealDB, while saved data and the theme are kept in the browser.

```mermaid
flowchart TD
  main["main.jsx"] --> theme["ThemeProvider"]
  theme --> browserRouter["BrowserRouter"]
  browserRouter --> app["App.jsx\nShared saved recipes and shopping items"]
  app --> header["Header\nNavigation, counts, theme toggle"]
  app --> routes{"Routes"}

  routes --> home["HomePage\nSearch and category filter"]
  home --> debounce["useDebounce\n400 ms"]
  debounce --> searchApi["api.js\nsearchRecipes"]
  searchApi --> mealdb[("TheMealDB")]
  mealdb --> searchApi
  searchApi --> cards["RecipeCard components"]
  cards -->|save or unsave| app

  routes --> detail["RecipePage\n/recipe/:id"]
  detail -->|get recipe by ID| recipeApi["api.js\ngetRecipe"]
  recipeApi --> mealdb
  detail -->|add ingredients| app

  routes --> saved["SavedPage"]
  app -->|saved recipes| saved
  saved -->|save or unsave| app

  routes --> shopping["ShoppingPage"]
  app -->|shopping items| shopping
  shopping -->|add, check, remove, clear| app

  app --> storage[("localStorage\nsaved and shopping")]
  theme --> themeStorage[("localStorage\ntheme")]
```

## Run it locally

You’ll need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open the local address printed by Vite in your terminal. Recipe search and recipe details need an internet connection to reach TheMealDB.

## Built with

- React
- React Router
- Vite
- TheMealDB API
- Browser `localStorage` for saved app data

## Project layout

```text
src/
  components/   Shared header and recipe card
  hooks/        Local storage and search debounce hooks
  pages/        Search, saved recipes, shopping list, and recipe details
  api.js        TheMealDB requests and recipe data mapping
  App.jsx       Shared state and page routes
  ThemeContext.jsx
```

This project helped me practise breaking a React app into components, passing shared state between pages, working with an API, and keeping simple user data in the browser.
