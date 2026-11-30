import { useState } from 'react'
import AnimatedText from '../components/AnimatedText'
import Reveal from '../components/Reveal'
import { sendMessage } from '../services/api'

const INFO = [
  { emoji: '📞', label: 'Phone', value: '+20 0000 565' },
  { emoji: '✉️', label: 'Email', value: 'Demomail@gmail.com' },
  { emoji: '📍', label: 'Address', value: '700, Green Lane, Cairo, Egypt' },
]

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (event) => {
    event.preventDefault()
    const formElement = event.currentTarget
    const form = new FormData(formElement)
    setStatus('sending')
    try {
      await sendMessage({ name: form.get('name'), email: form.get('email'), text: form.get('text') })
      formElement.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="page-hero__emoji" aria-hidden="true">💬</span>
          <h1><AnimatedText text="Contact Us" /></h1>
          <p className="fade-up" style={{ '--delay': '0.5s' }}>Questions about an order or a pet? Say hi.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            {INFO.map((item, i) => (
              <Reveal key={item.label} delay={i * 100} className="info-card">
                <span aria-hidden="true">{item.emoji}</span>
                <div>
                  <h3>{item.label}</h3>
                  <p>{item.value}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal as="form" className="checkout" onSubmit={handleSubmit} delay={150}>
            <h2>Send a message</h2>
            <label>Name<input name="name" type="text" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            <label>Message<textarea name="text" rows="5" required /></label>

            {status === 'sent' && <p className="form-ok" role="status">Thanks! We will get back to you soon. 🐾</p>}
            {status === 'error' && <p className="form-error" role="alert">Could not send. Please try again.</p>}

            <button type="submit" className="btn btn-primary btn-block" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </Reveal>
        </div>
      </section>
    </>
  )
}
