import { formatPrice } from '../utils/format'
import ProductArt from './ProductArt'
import QuantityStepper from './QuantityStepper'

export default function CartItem({ product, qty, onChange, onRemove }) {
  return (
    <li className="cart-item">
      <ProductArt product={product} size="sm" />
      <div className="cart-item__info">
        <h3>{product.name}</h3>
        <p>{product.size} · {formatPrice(product.price)}</p>
        <button type="button" className="link-btn" onClick={onRemove}>Remove</button>
      </div>
      <QuantityStepper value={qty} label={product.name} onChange={onChange} />
      <p className="cart-item__total">{formatPrice(product.price * qty)}</p>
    </li>
  )
}
