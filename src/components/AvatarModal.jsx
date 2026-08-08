import { useEffect } from 'react'
import './AvatarModal.css'

// Boxes are grouped into columns instead of a spanning grid-template-areas
// layout. The old layout let 'avatar' and 'skills' span two rows each,
// which forced the shorter cards in the same rows (Creative Work,
// Certifications) to sit inside a taller row track — leaving big empty
// gaps underneath them. Independent columns fix that: each column's
// height is just the sum of its own content, so nothing gets stretched.
const columnLeft = [
  {
    title: 'Languages',
    type: 'list',
    items: ['Urdu (native)', 'English — C1/C2 proficient user'],
  },
  {
    title: 'Creative Work',
    type: 'text',
    text: 'Smartphones: Future Trends Shaping Mobile Technology, Published an article on PenBlog covering AI, 5G, foldable devices, and future mobile innovations.',
  },
  {
    title: 'Certifications',
    type: 'list',
    items: [
      'IT Specialist — CertNexus',
      'Full Stack Web Development — NAVTTC',
      'English Language Certificate — LESA Trainers',
      'Management Lead — UAF',
    ],
  },
  {
    title: 'Recommendations',
    type: 'list',
    items: [
      'Syed Muhammad Ali Imran — Lecturer, CS, UAF',
      'Sohaib Nawaz — Lecturer, CS, UAF',
    ],
  },
]

const columnCenterTop = {
  title: 'Intro',
  type: 'text',
  text: 'Agentic AI Engineer & Full-Stack Web Developer with industry experience since 2022, building AI solutions and scalable web applications.',
}

const columnCenterBottom = {
  title: 'Work Experience',
  type: 'list',
  items: ['Sanomads', 'Echonet.Services', 'Tech Hub Innovation Center', 'Freelance At Fiver & Upwork'],
}

const columnRight = [
  {
    title: 'Education',
    type: 'list',
    items: [
      'BS Information Technology — University of Agriculture Faisalabad (2022–2026), CGPA 3.5',
      'Full Stack Web Development — NAVTTC (2024)',
    ],
  },
  {
    title: 'Skills',
    type: 'list',
    columns: true,
    items: [
      'Team Leadership & Coordination',
      'Problem-Solving & Analytical Thinking',
      'Project Management & Event Planning',
      
      'Communication & Presentation Skills',
      'n8n Workflow Automation',
      'OpenAI & GPT API Integration',
      'Webhooks & REST APIs',
      'Lead Generation Systems',
      'Error Handling & Debugging',
      'CRM & Email Automation',
      'Zapier & Make (Integromat)',
      'JSON Parsing & Data Handling',
      'HTML5 & CSS',
      'JavaScript (ES6+)',
      'React.js & Node.js',
      'PostgreSQL & MongoDB',
      'API Integration',
      'Python',
      'Firebase & Supabase',
    ],
  },
]

function Box({ title, type, text, items, columns }) {
  return (
    <div
      className={`avatar-modal-box${type === 'list' ? ' avatar-modal-box--list' : ''}${columns ? ' avatar-modal-box--columns' : ''}`}
    >
      <h4>{title}</h4>
      {type === 'list' ? (
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>{text}</p>
      )}
    </div>
  )
}

export default function AvatarModal({ onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    // Lock the background page so it can't scroll behind the modal
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  return (
    <div className="avatar-modal-backdrop" onClick={onClose}>
      <div className="avatar-modal-stage" onClick={(e) => e.stopPropagation()}>
        <div className="avatar-modal-columns">
          <div className="avatar-modal-col">
            {columnLeft.map((b) => (
              <Box key={b.title} {...b} />
            ))}
          </div>

          <div className="avatar-modal-col avatar-modal-col--center">
            <Box {...columnCenterTop} />
            <div className="avatar-modal-center">
              <div className="avatar-modal-img-wrap">
                <img src="/avatar.jpg" alt="Muhammad Daoud" className="avatar-modal-img" />
              </div>
            </div>
            <Box {...columnCenterBottom} />
          </div>

          <div className="avatar-modal-col">
            {columnRight.map((b) => (
              <Box key={b.title} {...b} />
            ))}
          </div>
        </div>

        <button className="avatar-modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>
    </div>
  )
}