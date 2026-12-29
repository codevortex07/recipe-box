// Header: the bar at the top of the page
import { NavLink } from 'react-router'
import { useTheme } from '../ThemeContext.jsx'

function Header({ savedCount, itemCount }) {
  const { dark, setDark } = useTheme()

  return (
    <header className="header">
      <span className="logo">🍳 Recipe Box</span>
      <nav>
        <NavLink to="/">Recipes</NavLink>
        <NavLink to="/saved">
          Saved {savedCount > 0 && (
            <span className="badge">{savedCount}</span>
          )}
        </NavLink>
        <NavLink to="/shopping">
          Shopping list {itemCount > 0 && (
            <span className="badge">{itemCount}</span>
          )}
        </NavLink>
      </nav>
      <button className="theme" onClick={() => setDark(!dark)}>
        {dark ? '☀️ Light' : '🌙 Dark'}
      </button>
    </header>
  )
}

export default Header
