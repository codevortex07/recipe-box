import { useEffect, useRef, useState } from 'react'
import RecipeCard from '../components/RecipeCard.jsx'
import { searchRecipes } from '../api.js'
import useDebounce from '../hooks/useDebounce.js'

function HomePage({ saved, onToggleSave }) {
  const [query, setQuery] = useState('')
  const search = useDebounce(query, 400)
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [category, setCategory] = useState('All')
  // Put the cursor in the search box
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current.focus()
  }, [])

  // Press slash to jump to the search box
  useEffect(() => {
    function handleKeyDown(event) {
      if (
        event.key === '/' &&
        document.activeElement !== inputRef.current
      ) {
        event.preventDefault()
        inputRef.current.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    let ignore = false
    async function loadRecipes() {
      setLoading(true)
      setError(null)
      try {
        const results = await searchRecipes(search)
        if (!ignore) setRecipes(results)
      } catch {
        if (!ignore) setError('Could not load recipes. Check your internet and try again.')
      }
      if (!ignore) setLoading(false)
    }
    loadRecipes()
    return () => {
      ignore = true
    }
  }, [search])

  const categories = [
    'All',
    ...new Set(recipes.map((recipe) => recipe.category)),
  ]

  const active = categories.includes(category)
    ? category
    : 'All'

  const shown = active === 'All'
    ? recipes
    : recipes.filter((recipe) => recipe.category === active)

  return (
    <section>
      <div className="filters">
        <input
          ref={inputRef}
          className="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search recipes, like cake or tofu"
        />
        <select
          value={active}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </div>
      {loading && <p className="status">Loading recipes...</p>}
      {error && <p className="status error">{error}</p>}
      {!loading && !error && recipes.length === 0 && (
        <p className="status">
          No recipes found for "{search}".
        </p>
      )}
      <div className="grid">
        {shown.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            isSaved={saved.some((r) => r.id === recipe.id)}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </section>
  )
}

export default HomePage