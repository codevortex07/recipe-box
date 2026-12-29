// Dark mode, shared with context
import { createContext, useContext } from 'react'
import useLocalStorage from './hooks/useLocalStorage.js'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [dark, setDark] = useLocalStorage('dark', false)

  return (
    <ThemeContext value={{ dark, setDark }}>
      {children}
    </ThemeContext>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
