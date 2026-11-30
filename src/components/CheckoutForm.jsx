import { useState } from 'react'
import { placeOrder } from '../services/api'

const CITIES = ['Cairo', 'Giza', 'Alexandria', 'Other']

/** Collects delivery details and sends the order. `onPlaced(order)` runs on success. */
export default function CheckoutForm({ lines, totals, onPlaced }) {
  const [status, setStatus] = useState('idle') // idle | sending | error

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const order = {
      customer: Object.fromEntries(['name', 'phone', 'city', 'address', 'notes'].map((k) => [k, form.get(k)])),
      payment: form.get('payment'),
      items: lines.map(({ product, qty }) => ({ id: product.id, name: product.name, qty, price: product.price })),
      totals,
    }

    setStatus('sending')
    try {
      const { id } = await placeOrder(order)
      onPlaced({ id, name: order.customer.name, total: totals.total })
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="checkout" onSubmit={handleSubmit}>
      <h2>Delivery details</h2>

      <label>
        Full name
        <input name="name" type="text" autoComplete="name" required />
      </label>

      <div className="form-row">
        <label>
          Phone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="01012345678"
            pattern="^(\+20|0)?1[0125][0-9]{8}$"
            title="Egyptian mobile number, e.g. 01012345678"
            required
          />
        </label>
        <label>
          City
          <select name="city" defaultValue="Cairo">
            {CITIES.map((city) => (
              <option key={city}>{city}</option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Address
        <input name="address" type="text" autoComplete="street-address" required />
      </label>

      <label>
        Notes (optional)
        <textarea name="notes" rows="2" placeholder="Floor, landmark, delivery time…" />
      </label>

      <fieldset>
        <legend>Payment</legend>
        <label className="radio">
          <input type="radio" name="payment" value="cash" defaultChecked /> Cash on delivery
        </label>
        <label className="radio radio--disabled">
          <input type="radio" name="payment" value="card" disabled /> Card (coming soon)
        </label>
      </fieldset>

      {status === 'error' && (
        <p className="form-error" role="alert">Something went wrong. Please try again.</p>
      )}

      <button type="submit" className="btn btn-primary btn-block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Placing order…' : 'Place order'}
      </button>
    </form>
  )
}
