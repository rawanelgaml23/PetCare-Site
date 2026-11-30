import { serviceIcon1, serviceIcon2, serviceIcon3 } from '../../assets'
import Reveal from '../../components/Reveal'
import Tilt from '../../components/Tilt'

const SERVICES = [
  { icon: serviceIcon1, title: 'Pet Grooming', text: 'Fresh grooming and a healthy coat to keep your pet happy.' },
  { icon: serviceIcon2, title: 'Pet Health', text: 'Gentle wellness support and attentive care for daily comfort.' },
  { icon: serviceIcon3, title: 'Pet Boarding', text: 'Safe, warm, and fun stays while you are away from home.' },
]

export default function Services() {
  return (
    <section className="section section--cream">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">What we do</span>
          <h2>
            Services for <strong>every pet</strong>
          </h2>
          <p>Full care, comfort, and wellness for your best companion.</p>
        </Reveal>

        <div className="service-grid">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 120}>
              <Tilt className="service-card">
                <div className="service-card__icon">
                  <img src={service.icon} alt="" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
