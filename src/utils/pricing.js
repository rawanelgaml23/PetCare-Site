export const MAX_QTY = 20
export const FREE_DELIVERY_FROM = 500
export const DELIVERY_FEE = 40

/** lines = [{ product, qty }] */
export function calcTotals(lines) {
  const count = lines.reduce((sum, line) => sum + line.qty, 0)
  const subtotal = lines.reduce((sum, line) => sum + line.qty * line.product.price, 0)
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE
  return { count, subtotal, delivery, total: subtotal + delivery }
}
