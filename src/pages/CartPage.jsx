import { ShoppingBag } from 'lucide-react'
import { CartItem } from '../components/CartItem'
import { Button, LinkButton } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { useCart } from '../hooks/useCart'
import { formatCurrency } from '../utils/formatCurrency'

export function CartPage() {
  const {
    cartItems,
    clearCart,
    decreaseQuantity,
    getTotal,
    increaseQuantity,
    removeFromCart,
  } = useCart()

  const total = getTotal()

  return (
    <main className="page">
      <div className="page-heading">
        <p className="eyebrow">Compra actual</p>
        <h1>Carrito</h1>
      </div>

      {cartItems.length === 0 ? (
        <EmptyState
          actionLabel="Ir a productos"
          actionTo="/products"
          icon={ShoppingBag}
          title="Tu carrito esta vacio"
        >
          Agrega productos para ver cantidades, subtotales y el total dinamico.
        </EmptyState>
      ) : (
        <section className="cart-layout">
          <div className="cart-list">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onDecrease={decreaseQuantity}
                onIncrease={increaseQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <aside className="summary">
            <h2>Resumen</h2>
            <div className="summary-row">
              <span>Productos</span>
              <span>{cartItems.length}</span>
            </div>
            <div className="summary-row total-row">
              <span>Total</span>
              <strong>{formatCurrency(total)}</strong>
            </div>
            <LinkButton to="/checkout">
              Finalizar compra
            </LinkButton>
            <Button variant="secondary" onClick={clearCart}>
              Vaciar carrito
            </Button>
          </aside>
        </section>
      )}
    </main>
  )
}
