import { petCare } from '../../assets'
import Reveal from '../../components/Reveal'
import Link from '../../router/Link'

export default function CareSection() {
  return (
    <section className="section">
      <div className="container split">
        <Reveal className="split__media">
          <img src={petCare} alt="Cat being cared for" />
        </Reveal>
        <Reveal className="split__copy" delay={150}>
          <h2>
            We care for your pet <strong>As you do</strong>
          </h2>
          <p>
            From regular checkups to loving attention, Pets is here to make every day brighter and safer
            for your companion.
          </p>
          <Link to="/about" className="btn btn-primary">About Us</Link>
        </Reveal>
      </div>
    </section>
  )
}
