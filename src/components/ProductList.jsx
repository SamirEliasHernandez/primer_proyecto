import { Search } from 'lucide-react'
import { ProductCard } from './ProductCard'
import { EmptyState } from './ui/EmptyState'

export function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <EmptyState icon={Search} title="Sin resultados">
        No encontramos productos con esos filtros.
      </EmptyState>
    )
  }

  return (
    <section className="product-grid" aria-label="Listado de productos">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </section>
  )
}
