import { MAX_QTY } from '../utils/pricing'

export default function QuantityStepper({ value, onChange, label = 'item' }) {
  return (
    <div className="stepper">
      <button type="button" onClick={() => onChange(value - 1)} aria-label={`Remove one ${label}`}>
        −
      </button>
      <span aria-live="polite">{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QTY}
        aria-label={`Add one ${label}`}
      >
        +
      </button>
    </div>
  )
}
