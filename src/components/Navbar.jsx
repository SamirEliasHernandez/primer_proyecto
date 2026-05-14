import { Moon, ShoppingBag, ShoppingCart, Sun } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

export function Navbar({ theme, onToggleTheme }) {
  const { cartCount } = useCart()
  const ThemeIcon = theme === 'dark' ? Sun : Moon

  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        <span>
          <ShoppingBag size={18} aria-hidden="true" />
        </span>
        Mini Tienda 
      </NavLink>

      <nav className="nav-links" aria-label="Navegacion principal"> /* Agregado aria-label para mejorar accesibilidad */
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/products">Productos</NavLink>
      </nav>

      <div className="nav-actions">
        <button
          type="button"
          className="icon-button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
          title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
        >
          <ThemeIcon size={18} aria-hidden="true" />
        </button>

        <NavLink to="/cart" className="cart-link">
          <ShoppingCart size={18} aria-hidden="true" />
          <span>{cartCount}</span>
        </NavLink>
      </div>
    </header>
  )
}
