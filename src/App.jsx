import { useEffect } from 'react'
import { Routes, Route } from 'react-router'
import Header from './components/Header.jsx'
import HomePage from './pages/HomePage.jsx'
import SavedPage from './pages/SavedPage.jsx'
import ShoppingPage from './pages/ShoppingPage.jsx'
import RecipePage from './pages/RecipePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'
import { useTheme } from './ThemeContext.jsx'

// App: the main component
function App() {
  // Saved recipes, shared by the whole app
  const [saved, setSaved] = useLocalStorage('saved', [])
  // Shopping list, shared so any page can add to it
  const [items, setItems] = useLocalStorage('shopping', [])
  const { dark } = useTheme()

  // Effect: keep the tab title in step with saved
  useEffect(() => {
    document.title = `Recipe Box (${saved.length} saved)`
  }, [saved])

  function toggleSave(recipe) {
    const isSaved = saved.some((r) => r.id === recipe.id)
    if (isSaved) {
      setSaved(saved.filter((r) => r.id !== recipe.id))
    } else {
      setSaved([...saved, recipe])
    }
  }

  function addItem(name) {
    const newItem = {
      id: crypto.randomUUID(),
      name,
      done: false,
    }
    setItems((current) => [...current, newItem])
  }

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <Header
        savedCount={saved.length}
        itemCount={items.length}
      />
      <main>
        {/* Pages: one route for each address */}
        <Routes>
          <Route path="/" element={
            <HomePage
              saved={saved}
              onToggleSave={toggleSave}
            />
          } />
          <Route path="/saved" element={
            <SavedPage
              saved={saved}
              onToggleSave={toggleSave}
            />
          } />
          <Route path="/shopping" element={
            <ShoppingPage
              items={items}
              setItems={setItems}
              onAddItem={addItem}
            />
          } />
          <Route path="/recipe/:id" element={
            <RecipePage
              saved={saved}
              onToggleSave={toggleSave}
              onAddItem={addItem}
            />
          } />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
