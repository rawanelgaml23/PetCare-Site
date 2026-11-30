import { useState } from 'react'
import CartItem from '../components/CartItem'
import CheckoutForm from '../components/CheckoutForm'
import { useCart } from '../hooks/useCart'
import Link from '../router/Link'
import { formatPrice } from '../utils/format'
import { FREE_DELIVERY_FROM } from '../utils/pricing'

function EmptyCart() {
  return (
    <section className="section">
      <div className="container empty">
        <span aria-hidden="true">🛒</span>
        <h1>Your cart is empty</h1>
        <p>Pick something tasty for your best friend.</p>
        <div className="hero-actions">
          <Link to="/food/dog" className="btn btn-primary">Dog food</Link>
          <Link to="/food/cat" className="btn btn-primary">Cat food</Link>
        </div>
      </div>
    </section>
  )
}

function OrderPlaced({ order }) {
  return (
    <section className="section">
      <div className="container empty">
        <svg className="check" viewBox="0 0 52 52" aria-hidden="true">
          <circle cx="26" cy="26" r="24" />
          <path d="M15 27l8 8 15-16" />
        </svg>
        <h1>Thank you{order.name ? `, ${order.name.split(' ')[0]}` : ''}!</h1>
        <p>
          Order <strong>{order.id}</strong> is confirmed. Total to pay on delivery:{' '}
          <strong>{formatPrice(order.total)}</strong>.
        </p>
        <Link to="/food" className="btn btn-primary">Keep shopping</Link>
      </div>
    </section>
  )
}

export default function Cart() {
  const { lines, totals, setQty, removeItem, clear } = useCart()
  const [placed, setPlaced] = useState(null)

  if (placed) return <OrderPlaced order={placed} />
  if (lines.length === 0) return <EmptyCart />

  const missing = FREE_DELIVERY_FROM - totals.subtotal
  const progress = Math.min(100, (totals.subtotal / FREE_DELIVERY_FROM) * 100)

  const handlePlaced = (order) => {
    clear()
    setPlaced(order)
  }

  return (
    <section className="section section--tight">
      <div className="container">
        <h1 className="page-title">Your cart</h1>

        <div className="cart-layout">
          <div>
            <ul className="cart-list">
              {lines.map(({ product, qty }) => (
                <CartItem
                  key={product.id}
                  product={product}
                  qty={qty}
                  onChange={(next) => setQty(product.id, next)}
                  onRemove={() => removeItem(product.id)}
                />
              ))}
            </ul>

            <div className="free-delivery">
              <p>
                {missing > 0
                  ? <>Add <strong>{formatPrice(missing)}</strong> more for free delivery 🚚</>
                  : <>🎉 You get <strong>free delivery</strong>!</>}
              </p>
              <div className="progress"><span style={{ width: `${progress}%` }} /></div>
            </div>
          </div>

          <aside className="summary">
            <h2>Order summary</h2>
            <dl>
              <div><dt>Items ({totals.count})</dt><dd>{formatPrice(totals.subtotal)}</dd></div>
              <div><dt>Delivery</dt><dd>{totals.delivery === 0 ? 'Free' : formatPrice(totals.delivery)}</dd></div>
              <div className="summary__total"><dt>Total</dt><dd>{formatPrice(totals.total)}</dd></div>
            </dl>
            <CheckoutForm lines={lines} totals={totals} onPlaced={handlePlaced} />
          </aside>
        </div>
      </div>
    </section>
  )
}
