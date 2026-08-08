import { useState, useEffect } from 'react'
import './Contact.css'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    if (status === 'sent' || status === 'error') {
      const timer = setTimeout(() => setStatus('idle'), 4000)
      return () => clearTimeout(timer)
    }
  }, [status])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!ACCESS_KEY) {
      setStatus('error')
      setErrorMsg('Missing access key — check your .env file and restart the dev server.')
      return
    }

    setStatus('sending')
    setErrorMsg('')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: form.name,
          phone: form.phone,
          email: form.email,
          message: form.message,
          subject: 'New form submitted — Daoud Portfolio',
          from_name: 'Daoud Portfolio',
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message || 'Send failed')

      setStatus('sent')
      setForm({ name: '', phone: '', email: '', message: '' })
    } catch (err) {
      console.error('Web3Forms send failed:', err)
      setStatus('error')
      setErrorMsg(err.message || 'Something went wrong.')
    }
  }

  return (
    <section className="contact" id="contact">
      
      <h2>Tell me about your next project</h2>
      <div className="contact-actions">
        <a className="pill-btn" href="mailto:muhammaddaoudqadir@gmail.com">Email me</a>
        <a className="pill-btn pill-outline" href="https://wa.me/923322522329" target="_blank" rel="noreferrer">WhatsApp</a>
      </div>

      <div className="contact-card">
        <div className="promo-banner">
          <span className="promo-percent">30% OFF</span>
          <p className="promo-text">
            If this is your first project with me, you get 30% off just mention it when we talk.
          </p>
        </div>

        {status === 'sent' ? (
          <div className="status-card success-card">
            <span className="status-icon">✓</span>
            <h3>Message sent</h3>
            <p>Thanks for reaching out — I'll reply soon.</p>
          </div>
        ) : status === 'error' ? (
          <div className="status-card error-card">
            <span className="status-icon">!</span>
            <h3>Couldn't send</h3>
            <p>{errorMsg || 'Try WhatsApp or email instead.'}</p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone number"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="What are you building?"
              rows={4}
              value={form.message}
              onChange={handleChange}
              required
            />
            <button className="pill-btn" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>

      <footer className="footer">
        © {new Date().getFullYear()} Muhammad Daoud
      </footer>
    </section>
  )
}