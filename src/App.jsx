import { BrowserRouter } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { CartProvider } from './context/CartContext'
import { AppRoutes } from './routes/AppRoutes'
import './styles/main.css'

const THEME_STORAGE_KEY = 'mini-tienda-theme'

const getInitialTheme = () => {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
  return savedTheme === 'dark' ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <BrowserRouter>
      <CartProvider>
        <AppRoutes theme={theme} onToggleTheme={toggleTheme} />
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
