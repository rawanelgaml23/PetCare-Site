/** Placeholder product picture (emoji on a gradient). Swap for <img> once you have photos. */
export default function ProductArt({ product, size = 'md' }) {
  const [from, to] = product.colors
  return (
    <div
      className={`product-art product-art--${size}`}
      style={{ background: `linear-gradient(145deg, ${from}, ${to})` }}
      aria-hidden="true"
    >
      <span>{product.emoji}</span>
    </div>
  )
}
