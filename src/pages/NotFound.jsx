import Link from '../router/Link'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container empty">
        <span aria-hidden="true">🐕‍🦺</span>
        <h1>Page not found</h1>
        <p>This page ran away. Let’s take you back home.</p>
        <Link to="/" className="btn btn-primary">Back to home</Link>
      </div>
    </section>
  )
}
