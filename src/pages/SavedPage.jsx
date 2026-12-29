import { useState } from 'react'
import RecipeCard from '../components/RecipeCard.jsx'

function SavedPage({ saved, onToggleSave }) {
  // Sort: newest first, or A to Z
  const [sortBy, setSortBy] = useState('newest')

  if (saved.length === 0) {
    return (
      <p className="status">
        No saved recipes yet.
        Tap Save on any recipe you like.
      </p>
    )
  }

  const sorted = sortBy === 'az'
    ? [...saved].sort((a, b) => a.name.localeCompare(b.name))
    : [...saved].reverse()

  return (
    <section>
      <div className="page-title">
        <h2>Saved recipes</h2>
        <select value={sortBy} onChange={(event) =>
          setSortBy(event.target.value)}>
          <option value="newest">Newest first</option>
          <option value="az">A to Z</option>
        </select>
      </div>
      <div className="grid">
        {sorted.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            isSaved={true}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </section>
  )
}

export default SavedPage