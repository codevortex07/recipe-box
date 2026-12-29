import { useState } from 'react'

function ShoppingPage({ items, setItems, onAddItem }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (text.trim() === '') return
    onAddItem(text.trim())
    setText('')
  }

  function toggleItem(id) {
    setItems(items.map((item) =>
      item.id === id ? { ...item, done: !item.done } : item
    ))
  }

  function removeItem(id) {
    setItems(items.filter((item) => item.id !== id))
  }

  function clearTicked() {
    setItems(items.filter((item) => !item.done))
  }

  const left = items.filter((item) => !item.done).length

  return (
    <section className="shopping">
      <h2>Shopping list</h2>
      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Add an item, like eggs"
        />
        <button>Add</button>
      </form>
      {items.length === 0 ? (
        <p className="status">Your list is empty.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li
              key={item.id}
              className={item.done ? 'done' : ''}
            >
              <label>
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleItem(item.id)}
                />
                {item.name}
              </label>
              <button
                className="remove"
                onClick={() => removeItem(item.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="left">
        {left} left to buy
        {left < items.length && (
          <button onClick={clearTicked}>
            Clear ticked
          </button>
        )}
        <button onClick={() => setItems([])}>
          Clear all
        </button>
      </p>
    </section>
  )
}

export default ShoppingPage