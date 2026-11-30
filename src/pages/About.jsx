import AnimatedText from '../components/AnimatedText'
import Reveal from '../components/Reveal'
import Tilt from '../components/Tilt'
import { petCare } from '../assets'
import AboutBanner from './home/AboutBanner'

const VALUES = [
  { emoji: '❤️', title: 'Love first', text: 'Every pet is treated like family, every single day.' },
  { emoji: '🌿', title: 'Quality food', text: 'Carefully chosen recipes with ingredients we trust.' },
  { emoji: '🚚', title: 'Fast delivery', text: 'Fresh orders at your door across Cairo and Giza.' },
]

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="page-hero__emoji" aria-hidden="true">💛</span>
          <h1><AnimatedText text="About Pets" /></h1>
          <p className="fade-up" style={{ '--delay': '0.5s' }}>
            Love, care, and comfort for every furry friend.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal className="split__media">
            <img src={petCare} alt="Cat being cared for" />
          </Reveal>
          <Reveal className="split__copy" delay={150}>
            <h2>We care for your pet <strong>As you do</strong></h2>
            <p>
              From regular checkups to loving attention, Pets is here to make every day brighter and safer
              for your companion. We started with grooming and boarding, and now we also bring the best
              dog and cat food straight to your home.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container service-grid">
          {VALUES.map((value, i) => (
            <Reveal key={value.title} delay={i * 120}>
              <Tilt className="service-card">
                <div className="value-emoji" aria-hidden="true">{value.emoji}</div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      <AboutBanner />
    </>
  )
}
