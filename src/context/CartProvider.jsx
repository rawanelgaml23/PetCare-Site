import { useEffect, useMemo, useReducer, useState } from 'react'
import { products } from '../data/products'
import { calcTotals } from '../utils/pricing'
import { CartContext } from './cartContext'
import { cartReducer, loadCart, saveCart } from './cartReducer'

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)
  const [lastAdded, setLastAdded] = useState(null)

  useEffect(() => saveCart(items), [items])

  const value = useMemo(() => {
    const lines = products
      .filter((product) => items[product.id])
      .map((product) => ({ product, qty: items[product.id] }))

    return {
      items,
      lines,
      totals: calcTotals(lines),
      lastAdded,
      addItem: (product) => {
        dispatch({ type: 'add', id: product.id })
        setLastAdded((prev) => ({ name: product.name, key: (prev?.key ?? 0) + 1 }))
      },
      setQty: (id, qty) => dispatch({ type: 'set', id, qty }),
      removeItem: (id) => dispatch({ type: 'set', id, qty: 0 }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [items, lastAdded])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
