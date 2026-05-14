import { ShoppingCart } from 'lucide-react'
import { Button } from './ui/Button'
import { formatCurrency } from '../utils/formatCurrency'

export function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-content">
        <p className="category">{product.category}</p>
        <h3>{product.name}</h3>
        <strong>{formatCurrency(product.price)}</strong>
        <Button onClick={() => onAddToCart(product)} className="full-width">
          <ShoppingCart size={16} aria-hidden="true" />
          Agregar
        </Button>
      </div>
    </article>
  )
}
