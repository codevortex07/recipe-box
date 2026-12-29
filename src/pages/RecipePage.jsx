import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getRecipe } from '../api.js'

function RecipePage({ saved, onToggleSave, onAddItem }) {
  // One recipe, read from the address
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)
  const [error, setError] = useState(null)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    let ignore = false
    getRecipe(id)
      .then((result) => {
        if (!ignore) setRecipe(result)
      })
      .catch(() => {
        if (!ignore) {
          setError('Sorry, we could not find that recipe.')
        }
      })
    return () => {
      ignore = true
    }
  }, [id])

  function addIngredients() {
    recipe.ingredients.forEach((ingredient) =>
      onAddItem(ingredient)
    )
    setAdded(true)
  }

  const isSaved = saved.some((r) => r.id === id)

  if (error) return <p className="status error">{error}</p>
  if (!recipe) {
    return <p className="status">Loading recipe...</p>
  }

  return (
    <article className="recipe">
      <Link to="/" className="back">← All recipes</Link>
      <img src={recipe.image} alt={recipe.name} />
      <h2>{recipe.name}</h2>
      <p className="tags">
        <span className="tag">{recipe.category}</span>
        {recipe.area && (
          <span className="tag">{recipe.area}</span>
        )}
      </p>
      <div className="actions">
        <button
          className={isSaved ? 'save saved' : 'save'}
          onClick={() => onToggleSave(recipe)}
        >
          {isSaved ? '♥ Saved' : '♡ Save'}
        </button>
        {recipe.video && (
          <a
            href={recipe.video}
            target="_blank"
            rel="noreferrer"
          >
            Watch on YouTube
          </a>
        )}
      </div>
      <h3>Ingredients</h3>
      <ul className="ingredients">
        {recipe.ingredients.map((ingredient) => (
          <li key={ingredient}>{ingredient}</li>
        ))}
      </ul>
      <button
        className="primary"
        onClick={addIngredients}
        disabled={added}
      >
        {added
          ? 'Added to your shopping list ✓'
          : 'Add ingredients to shopping list'}
      </button>
      <h3>Method</h3>
      <p className="method">{recipe.instructions}</p>
    </article>
  )
}

export default RecipePage
