// RecipeCard: one recipe card
import { Link } from 'react-router'

function RecipeCard({ recipe, isSaved, onToggleSave }) {
  // Only show a tag when there's data for it
  return (
    <article className="card">
      <Link to={`/recipe/${recipe.id}`}>
        <img src={recipe.image} alt={recipe.name} />
      </Link>
      <div className="card-body">
        <h3>{recipe.name}</h3>
        <p className="tags">
          <span className="tag">{recipe.category}</span>
          {recipe.area && (
            <span className="tag">{recipe.area}</span>
          )}
        </p>
        <button
          className={isSaved ? 'save saved' : 'save'}
          onClick={() => onToggleSave(recipe)}
        >
          {isSaved ? '♥ Saved' : '♡ Save'}
        </button>
      </div>
    </article>
  )
}

export default RecipeCard
