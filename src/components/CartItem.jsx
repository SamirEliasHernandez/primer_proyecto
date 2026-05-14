import { Minus, Plus, Trash2 } from 'lucide-react'
import { formatCurrency } from '../utils/formatCurrency'

export function CartItem({
  item,
  onDecrease,
  onIncrease,
  onRemove,
}) {
  return (
    <article className="cart-item">
      <img src={item.image} alt={item.name} />

      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p>{formatCurrency(item.price)} c/u</p>
      </div>

      <div className="quantity-controls" aria-label={`Cantidad de ${item.name}`}>
        <button type="button" onClick={() => onDecrease(item.id)}>
          <Minus size={16} aria-hidden="true" />
        </button>
        <span>{item.quantity}</span>
        <button type="button" onClick={() => onIncrease(item.id)}>
          <Plus size={16} aria-hidden="true" />
        </button>
      </div>

      <strong>{formatCurrency(item.price * item.quantity)}</strong>

      <button
        type="button"
        className="icon-button destructive-button"
        onClick={() => onRemove(item.id)}
        aria-label={`Eliminar ${item.name}`}
        title="Eliminar"
      >
        <Trash2 size={18} aria-hidden="true" />
      </button>
    </article>
  )
}
