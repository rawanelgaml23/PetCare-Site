import Reveal from '../../components/Reveal'
import Link from '../../router/Link'

export default function AboutBanner() {
  return (
    <section className="banner">
      <Reveal className="container banner__inner">
        <h2>Why go with Pets?</h2>
        <p>
          Because your pets deserve warm care, trusted support, and a place where they always feel at home.
        </p>
        <div className="hero-actions">
          <Link to="/food" className="btn btn-white">Shop food</Link>
          <Link to="/contact" className="btn btn-outline-light">Contact Us</Link>
        </div>
      </Reveal>
    </section>
  )
}
