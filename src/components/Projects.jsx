import { useState } from 'react'
import './Projects.css'
import CaseStudyModal from './CaseStudyModal.jsx'

const projects = [
  {
    name: 'Sanomads — AI Automation Suite',
    tag: 'AI Automation',
    desc: 'Email automation, lead generation, YouTube auto-upload and CRM outreach workflows built in n8n.',
    link: null,
    caseStudy: {
      client: 'Sanomads',
      problem: 'Sanomads was manually posting content and chasing leads across LinkedIn, email, and their CRM every day, eating hours that should have gone into actual client work.',
      solution: 'I built a set of n8n workflows that generate and publish LinkedIn content automatically, capture and route new leads into their CRM, and handle outreach emails and YouTube uploads without manual steps in between.',
      stack: ['n8n', 'OpenAI API', 'LinkedIn API', 'Webhooks', 'CRM Integration'],
      results: [
        'Daily posting and outreach now runs on autopilot',
        'Lead capture-to-CRM time dropped from hours to seconds',
        'Freed up the team to focus on client delivery instead of admin work',
      ],
    },
  },
  {
    name: 'DigiSparo.com',
    tag: 'Full Stack Web',
    desc: 'Business website with a React front end and a Node.js backend.',
    link: 'https://DigiSparo.com',
    caseStudy: {
      client: 'DigiSparo',
      problem: 'The client needed a fast, professional business website that could represent their brand online and scale as their catalog and traffic grew.',
      solution: 'I designed and built a full stack site from scratch — a React front end for a fast, responsive experience, and a Node.js backend to handle data and business logic cleanly.',
      stack: ['React', 'Node.js', 'REST APIs', 'Responsive UI'],
      results: [
        'Launched a production-ready site end to end',
        'Fast load times on both desktop and mobile',
        'Built on a codebase the client can extend as they grow',
      ],
    },
  },
  {
    name: 'DukesAutoDetail.com',
    tag: 'Full Stack Web',
    desc: 'Responsive business site built for a real client, from UI to backend logic.',
    link: 'https://DukesAutoDetail.com',
    caseStudy: {
      client: 'Dukes Auto Detail',
      problem: 'A local auto detailing business had no real online presence, so most potential customers never found them or trusted them enough to book.',
      solution: 'I built a clean, mobile-first business website covering their services, pricing, and contact/booking flow, with backend logic wired in so the site is ready to grow beyond a static page.',
      stack: ['React', 'Node.js', 'Responsive Design'],
      results: [
        'Gave the business a professional first impression online',
        'Clear service and pricing pages that reduce back-and-forth questions',
        'Mobile-optimized, since most local searches happen on phones',
      ],
    },
  },
  {
    name: 'PenBlog',
    tag: 'AI Product',
    desc: 'An AI blog-writing tool that generates full articles from a topic prompt.',
    link: null,
  },
  {
    name: 'Leaf Disease Detector',
    tag: 'AI / Web',
    desc: 'A web app that detects plant leaf disease from an uploaded image.',
    link: null,
  },
  {
    name: 'dudlify',
    tag: 'Personal Portfolio',
    desc: 'An earlier personal portfolio and project showcase.',
    link: 'https://dudlify.vercel.app',
  },
]

export default function Projects() {
  const [activeCaseStudy, setActiveCaseStudy] = useState(null)

  return (
    <section className="projects" id="work">
      <h2 className="projects-title">Selected work</h2>
      <div className="projects-grid">
        {projects.map((p) => (
          <div key={p.name} className="project-card">
            <span className="project-tag">{p.tag}</span>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <div className="project-actions">
              {p.caseStudy && (
                <button
                  type="button"
                  className="project-case-btn"
                  onClick={() => setActiveCaseStudy(p.caseStudy)}
                >
                  View case study
                </button>
              )}
              {p.link && (
                <a
                  className="project-visit-link"
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit site ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {activeCaseStudy && (
        <CaseStudyModal
          caseStudy={activeCaseStudy}
          onClose={() => setActiveCaseStudy(null)}
        />
      )}
    </section>
  )
}