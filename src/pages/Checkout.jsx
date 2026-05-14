import { Receipt } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { useCart } from '../hooks/useCart'
import { formatCurrency } from '../utils/formatCurrency'

export function Checkout() {
  const { cartItems, clearCart, getTotal } = useCart()
  const total = getTotal()

  return (
    <main className="page">
      <div className="page-heading">
        <p className="eyebrow">Resumen final</p>
        <h1>Checkout</h1>
      </div>

      {cartItems.length === 0 ? (
        <EmptyState
          actionLabel="Volver al catalogo"
          actionTo="/products"
          icon={Receipt}
          title="No hay productos para finalizar"
        >
          Cuando agregues productos, este espacio mostrara el resumen final.
        </EmptyState>
      ) : (
        <section className="checkout-panel">
          <div className="checkout-list">
            {cartItems.map((item) => (
              <div className="checkout-row" key={item.id}>
                <span>
                  {item.name} x {item.quantity}
                </span>
                <strong>{formatCurrency(item.price * item.quantity)}</strong>
              </div>
            ))}
          </div>

          <div className="checkout-total">
            <span>Total a pagar</span>
            <strong>{formatCurrency(total)}</strong>
          </div>

          <Button onClick={clearCart}>
            Confirmar compra
          </Button>
        </section>
      )}
    </main>
  )
}
