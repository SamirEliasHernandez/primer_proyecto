import { Route, Routes } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { CartPage } from '../pages/CartPage'
import { Checkout } from '../pages/Checkout'
import { Home } from '../pages/Home'
import { Products } from '../pages/Products'

export function AppRoutes({ theme, onToggleTheme }) {
  return (
    <>
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </>
  )
}
