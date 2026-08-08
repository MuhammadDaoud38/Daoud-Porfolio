import './Clients.css'

// Projects from the CV. `href: null` means no live link yet — those render
// as plain text instead of a clickable item.
const projects = [
  { name: 'Hollapic', href: 'https://www.hollapic.com/' },
  { name: 'Blogmads', href: 'http://www.blogmads.com/' },
  { name: 'DigiSparo', href: 'https://digisparo.com/' },
  { name: 'DukesAutoDetail', href: 'http://dukesautodetail.com/' },
  { name: 'VibeProspecting AI', href: 'https://www.vibeprospecting.ai/' },
  { name: 'AI Calling App', href: null },
  { name: 'Auto Job Applier', href: null },
  { name: 'Auto Cold Mail Sender', href: null },
  { name: 'AI Video Generator App', href: null },
  { name: 'Auto Posting App', href: null },
  { name: 'PenBlog', href: 'https://penblog.rf.gd/' },
  { name: 'Leaf Disease Detector', href: null },
  { name: 'Instagram Clone', href: null },
  { name: 'AI Lead Generation Workflow', href: null },
  { name: 'AI YouTube Auto Upload System', href: null },
]

// Duplicated once so the CSS marquee can loop seamlessly (scrolls exactly
// -50%, then jumps back unnoticed since the second half is identical).
const marqueeItems = [...projects, ...projects]

export default function Clients() {
  return (
    <section className="clients">
      <p className="clients-heading">These are my recent projects</p>
      <div className="clients-marquee">
        <div className="clients-track">
          {marqueeItems.map((p, i) =>
            p.href ? (
              <a
                key={`${p.name}-${i}`}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="client-name client-name--link"
              >
                {p.name}
              </a>
            ) : (
              <span key={`${p.name}-${i}`} className="client-name">
                {p.name}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  )
}