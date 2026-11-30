import { useMemo, useState } from 'react'
import AnimatedText from '../components/AnimatedText'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { productTypes, products } from '../data/products'
import Link from '../router/Link'
import NavLink from '../router/NavLink'
import { FREE_DELIVERY_FROM } from '../utils/pricing'
import { formatPrice } from '../utils/format'

const PAGE = {
  all: { title: 'Pet Food', emoji: '🐾', text: 'Everything your dog or cat loves to eat, in one place.' },
  dog: { title: 'Dog Food', emoji: '🐶', text: 'Hearty meals, crunchy treats and puppy formulas.' },
  cat: { title: 'Cat Food', emoji: '🐱', text: 'Tasty pouches, kibble, treats and kitten formulas.' },
}

const SORTS = {
  popular: (a, b) => b.rating - a.rating,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
}

/** pet = 'all' | 'dog' | 'cat' (picked by the route). Filters reset when the pet changes. */
export default function Food({ pet }) {
  const [type, setType] = useState('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('popular')
  const page = PAGE[pet]

  const visible = useMemo(() => {
    const search = query.trim().toLowerCase()
    return products
      .filter((p) => pet === 'all' || p.pet === pet)
      .filter((p) => type === 'all' || p.type === type)
      .filter((p) => !search || `${p.name} ${p.description}`.toLowerCase().includes(search))
      .sort(SORTS[sort])
  }, [pet, type, query, sort])

  return (
    <>
      <section className="page-hero">
        <div className="hero-paws" aria-hidden="true">
          {[8, 30, 55, 78, 92].map((x, i) => (
            <span key={x} style={{ left: `${x}%`, top: `${20 + ((i * 37) % 60)}%`, animationDelay: `${i * 0.7}s` }}>🐾</span>
          ))}
        </div>
        <div className="container">
          <span className="page-hero__emoji" aria-hidden="true">{page.emoji}</span>
          <h1><AnimatedText text={page.title} /></h1>
          <p className="fade-up" style={{ '--delay': '0.5s' }}>{page.text}</p>

          <nav className="pill-tabs fade-up" style={{ '--delay': '0.65s' }} aria-label="Pet type">
            <NavLink to="/food" end>All</NavLink>
            <NavLink to="/food/dog">🐶 Dogs</NavLink>
            <NavLink to="/food/cat">🐱 Cats</NavLink>
          </nav>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="toolbar">
            <div className="chips" role="group" aria-label="Food type">
              {productTypes.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`chip ${type === t.id ? 'is-active' : ''}`}
                  aria-pressed={type === t.id}
                  onClick={() => setType(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="toolbar__right">
              <input
                type="search"
                placeholder="Search food…"
                aria-label="Search food"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="popular">Top rated</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </div>
          </div>

          <p className="result-count">
            {visible.length} product{visible.length === 1 ? '' : 's'}
          </p>

          {visible.length > 0 ? (
            // Re-keying on the filters replays the staggered entrance animation.
            <div className="product-grid" key={`${type}-${sort}-${query}`}>
              {visible.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <span aria-hidden="true">🔍</span>
              <h2>Nothing matches your search</h2>
              <p>Try another word or pick a different food type.</p>
            </div>
          )}

          <Reveal className="delivery-note">
            <span aria-hidden="true">🚚</span>
            <p>
              Free delivery on orders over <strong>{formatPrice(FREE_DELIVERY_FROM)}</strong>. Ready to
              order? <Link to="/cart">Go to your cart</Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
