import { statBig, statCat, statDog } from '../../assets'
import CountUp from '../../components/CountUp'
import Reveal from '../../components/Reveal'
import Tilt from '../../components/Tilt'
import Link from '../../router/Link'

export default function AdoptSection() {
  return (
    <section className="section section--cream">
      <div className="container split split--reverse">
        <Reveal className="split__copy">
          <h2>
            We need your <strong>help to adopt</strong>
          </h2>
          <p>
            Give a loving home to a pet in need and become part of a happier, healthier community.
          </p>
          <Link to="/contact" className="btn btn-primary">Contact Us</Link>
        </Reveal>

        <Reveal className="stats" delay={150}>
          <Tilt className="stat stat--big">
            <img src={statBig} alt="" />
            <strong><CountUp to={452} /></strong>
            <span>Pets Available</span>
          </Tilt>
          <Tilt className="stat">
            <img src={statDog} alt="" />
            <strong><CountUp to={52} suffix="+" /></strong>
            <span>Pets Available</span>
          </Tilt>
          <Tilt className="stat">
            <img src={statCat} alt="" />
            <strong><CountUp to={52} suffix="+" /></strong>
            <span>Pets Available</span>
          </Tilt>
        </Reveal>
      </div>
    </section>
  )
}
