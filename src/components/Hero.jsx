import { useState, useEffect } from 'react'
import './Hero.css'
import AvatarModal from './AvatarModal.jsx'

const AGENCY_STATS = [
  'Started in 2025 - now trusted by 20+ clients and delivering 250+ projects.',
]

function useTypewriter(words, options) {
  const typingSpeed = options && options.typingSpeed ? options.typingSpeed : 55
  const deletingSpeed = options && options.deletingSpeed ? options.deletingSpeed : 28
  const pause = options && options.pause ? options.pause : 1300

  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setWordIndex((i) => (i + 1) % words.length)
    } else {
      timeout = setTimeout(() => {
        setText((t) =>
          deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
        )
      }, deleting ? deletingSpeed : typingSpeed)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, typingSpeed, deletingSpeed, pause])

  return text
}

export default function Hero() {
  const [open, setOpen] = useState(false)
  const agencyText = useTypewriter(AGENCY_STATS)

  return (
    <section className="hero" id="about">
      <div className="hero-avatar-wrap">
        <button
          className="hero-avatar-btn"
          onClick={() => setOpen(true)}
          aria-label="View skills and background"
        >
          <img src="/avatar.jpg" alt="Muhammad Daoud" className="hero-avatar-img" />
        </button>
        <span className="hero-avatar-hint">Click me</span>

        <a
          className="hero-agency-popup"
          href="https://aiflowmindagency.vercel.app/"
          target="_blank"
          rel="noreferrer"
        >
          <span className="hero-agency-role">Chief Executive Officer</span>
          <span className="hero-agency-name">Flowmind AI</span>
          <span className="hero-agency-typing">{agencyText}</span>
        </a>
      </div>
      <span className="hero-eyebrow">Muhammad Daoud <b>living</b> in Pakistan</span>
      <h1 className="hero-title">
        Building Agentic <br />AI systems,<span className="italic"></span>
        <br />
        and web applications.
      </h1>
      <p className="hero-sub">
        Agentic AI Engineer &amp; Full Stack Web Developer, I design
        intelligent, AI-driven systems and build fast, reliable, and
        beautifully responsive websites tailored to your business.
      </p>
     
  <div className="hero-actions">
        <a className="pill-btn" href="#contact">Let's talk</a>
      </div>
      {open && <AvatarModal onClose={() => setOpen(false)} />}
    </section>
  )
}