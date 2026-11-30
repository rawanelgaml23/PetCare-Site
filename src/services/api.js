// Frontend-only stubs. When the backend is ready, replace the body of each
// function with a real request, e.g.:
//   const res = await fetch('/api/orders', { method: 'POST', body: JSON.stringify(order), headers: {...} })
//   return res.json()
// The pages already handle loading + error states, so nothing else has to change.

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** order = { customer, items: [{ id, name, qty, price }], payment, totals } */
export async function placeOrder(order) {
  await wait(900)
  console.info('[api] order (stub):', order)
  return { id: `PET-${Math.floor(100000 + Math.random() * 900000)}` }
}

/** message = { name, email, text } */
export async function sendMessage(message) {
  await wait(700)
  console.info('[api] message (stub):', message)
  return { ok: true }
}
