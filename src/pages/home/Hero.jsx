import { dogHero } from '../../assets'
import AnimatedText from '../../components/AnimatedText'
import Link from '../../router/Link'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>
          <AnimatedText text="We Care" />
          <AnimatedText className="bold" text="For Your Pets" delay={0.35} />
        </h1>
        <p className="fade-up" style={{ '--delay': '1s' }}>
          Love, care, and comfort for every furry friend.
        </p>
        <Link to="/contact" className="btn btn-white fade-up" style={{ '--delay': '1.2s' }}>
          Contact Us
        </Link>
      </div>

      <div className="hero-dog fade-up" style={{ '--delay': '0.5s' }}>
        <img src={dogHero} alt="Happy corgi puppy" />
      </div>
    </section>
  )
}
