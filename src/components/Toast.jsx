import { useCart } from '../hooks/useCart'
import Link from '../router/Link'

/** "Added to cart" pop-up. A new `key` restarts the CSS animation on every add. */
export default function Toast() {
  const { lastAdded } = useCart()
  if (!lastAdded) return null

  return (
    <div className="toast" key={lastAdded.key} role="status">
      <span>🛒 {lastAdded.name} added</span>
      <Link to="/cart">View cart</Link>
    </div>
  )
}
