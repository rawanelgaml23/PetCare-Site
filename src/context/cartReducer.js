import { MAX_QTY } from '../utils/pricing'

const STORAGE_KEY = 'pets-cart-v1'

/** Cart state is a plain map: { [productId]: quantity } */
export function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    return saved && typeof saved === 'object' ? saved : {}
  } catch {
    return {}
  }
}

export function saveCart(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Storage can be blocked (private mode) – the cart still works in memory.
  }
}

export function cartReducer(state, action) {
  switch (action.type) {
    case 'add':
      return { ...state, [action.id]: Math.min((state[action.id] ?? 0) + 1, MAX_QTY) }
    case 'set': {
      const next = { ...state }
      if (action.qty <= 0) delete next[action.id]
      else next[action.id] = Math.min(action.qty, MAX_QTY)
      return next
    }
    case 'clear':
      return {}
    default:
      return state
  }
}
