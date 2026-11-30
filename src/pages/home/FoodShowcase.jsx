import ProductCard from '../../components/ProductCard'
import Reveal from '../../components/Reveal'
import Tilt from '../../components/Tilt'
import { products } from '../../data/products'
import Link from '../../router/Link'

const featured = products.filter((product) => product.featured)

export default function FoodShowcase() {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Pet food shop</span>
          <h2>
            Fresh meals for <strong>every bowl</strong>
          </h2>
          <p>Pick a favourite for your dog or cat and we deliver it to your door.</p>
        </Reveal>

        <div className="pet-picker">
          <Reveal>
            <Tilt as="div" className="pet-pick pet-pick--dog">
              <span className="pet-pick__emoji" aria-hidden="true">🐶</span>
              <h3>Dog food</h3>
              <p>Kibble, wet food, treats and puppy formulas.</p>
              <Link to="/food/dog" className="btn btn-white">Shop dog food</Link>
            </Tilt>
          </Reveal>
          <Reveal delay={120}>
            <Tilt as="div" className="pet-pick pet-pick--cat">
              <span className="pet-pick__emoji" aria-hidden="true">🐱</span>
              <h3>Cat food</h3>
              <p>Pouches, crunchy bites, treats and kitten formulas.</p>
              <Link to="/food/cat" className="btn btn-white">Shop cat food</Link>
            </Tilt>
          </Reveal>
        </div>

        <Reveal as="h3" className="subhead">Customer favourites</Reveal>
        <div className="product-grid">
          {featured.map((product, i) => (
            <Reveal key={product.id} delay={i * 90}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Reveal className="center-cta">
          <Link to="/food" className="btn btn-primary">See all products</Link>
        </Reveal>
      </div>
    </section>
  )
}
