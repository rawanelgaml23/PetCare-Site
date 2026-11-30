import { useCart } from '../hooks/useCart'
import { formatPrice } from '../utils/format'
import ProductArt from './ProductArt'
import QuantityStepper from './QuantityStepper'
import Tilt from './Tilt'

export default function ProductCard({ product, index = 0 }) {
  const { items, addItem, setQty } = useCart()
  const qty = items[product.id] ?? 0

  return (
    <Tilt as="article" className="product-card" style={{ '--i': index }}>
      <div className="product-card__top">
        <ProductArt product={product} />
        {product.badge && <span className="tag tag--hot">{product.badge}</span>}
        <span className="tag tag--pet">{product.pet === 'dog' ? '🐶 Dog' : '🐱 Cat'}</span>
      </div>

      <div className="product-card__body">
        <h3>{product.name}</h3>
        <p className="product-card__size">{product.size}</p>
        <p className="product-card__desc">{product.description}</p>
        <p className="product-card__rating" aria-label={`Rated ${product.rating} out of 5`}>
          ★ {product.rating}
        </p>

        <div className="product-card__buy">
          <p className="price">
            {formatPrice(product.price)}
            {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
          </p>
          {qty > 0 ? (
            <QuantityStepper value={qty} label={product.name} onChange={(next) => setQty(product.id, next)} />
          ) : (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => addItem(product)}>
              Add to cart
            </button>
          )}
        </div>
      </div>
    </Tilt>
  )
}
