import { useState } from 'react'
import './Process.css'

const plans = [
  {
    name: 'Standard',
    delivery: '15 working days delivery',
    desc: 'Best for most business websites and standard builds full planning, development, and testing.',
    features: [
      'Fixed scope & price',
      'Regular progress updates',
      'Free bug-fix window after delivery',
      'Clean, scalable code',
      'Mobile-responsive by default',
    ],
  },
  {
    name: 'Priority',
    delivery: '8 working days delivery',
    desc: 'For when you need it fast same quality, compressed timeline, dedicated focus on your project.',
    features: [
      'Faster turnaround',
      'Daily progress updates',
      'Priority support after delivery',
      'Dedicated 1:1 focus',
      'Skip-the-queue scheduling',
    ],
    highlight: true,
  },
  {
    name: 'Custom',
    delivery: 'Timeline & price on request',
    desc: 'For larger builds AI automation, multi-feature apps, or anything outside a fixed scope.',
    features: [
      'Tailored scope & pricing',
      'Milestone-based delivery',
      'Flexible engagement',
      'Direct access to me, no middlemen',
      'Scales with your roadmap',
    ],
  },
]

const items = [
  {
    q: 'How does pricing work?',
    a: 'Pricing depends on the scope — a landing page, a full business site, or an AI/automation build all cost differently. Once you share what you need, I give a clear fixed price upfront, so there are no surprises later. For bigger projects, I can also break it into milestones.',
  },
  {
    q: 'How will you deliver the project?',
    a: 'I work in stages: first I confirm requirements and share a rough plan/timeline, then build in milestones so you can see progress along the way, and finally test everything before handing it over. You get the full source code and a walkthrough of how it works.',
  },
  {
    q: 'What is your hiring process?',
    a: "Simple — message me on WhatsApp or LinkedIn with what you need. We'll have a quick call or chat to lock down the scope and timeline, I'll send a price, and once you confirm we start. Payment is usually split — partial upfront, rest on delivery.",
  },
  {
    q: 'How long does a typical project take?',
    a: "A simple business website usually takes 1–2 weeks. AI automation or custom app builds can take 2–4 weeks depending on complexity. I'll always give you a realistic timeline before we start, not just an optimistic guess.",
  },
  {
    q: 'Do you offer support after delivery?',
    a: 'Yes — every project comes with a short free support window for bug fixes. After that, I offer ongoing maintenance or feature updates on request.',
  },
  {
    q: "What's the Priority option for?",
    a: "If your launch date is close, Priority delivery compresses the timeline to about 8 working days without cutting corners — I just prioritize your project and give it dedicated daily focus.",
  },
]

function PlanCard({ plan }) {
  return (
    <div className={`plan-card ${plan.highlight ? 'highlight' : ''}`}>
      {plan.highlight && <span className="plan-badge">Fastest</span>}
      <h3 className="plan-name">{plan.name}</h3>
      <p className="plan-delivery">{plan.delivery}</p>
      <p className="plan-desc">{plan.desc}</p>
      <ul className="plan-features">
        {plan.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <a
        className="plan-cta"
        href="https://wa.me/923322522329"
        target="_blank"
        rel="noreferrer"
      >
        Get started
      </a>
    </div>
  )
}

function AccordionItem({ item, isOpen, onClick }) {
  return (
    <div className={`accordion-item ${isOpen ? 'open' : ''}`}>
      <button className="accordion-header" onClick={onClick}>
        <span>{item.q}</span>
        <span className="accordion-icon">{isOpen ? '−' : '+'}</span>
      </button>
      <div className="accordion-body">
        <p>{item.a}</p>
      </div>
    </div>
  )
}

export default function Process() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="process" id="process">
      <h2 className="process-title">Pricing &amp; how I work</h2>
      <p className="process-sub">
        Thinking of hiring me for a project? Here's how pricing, delivery, and the hiring process work.
      </p>

      <div className="plans-grid">
        {plans.map((plan) => (
          <PlanCard key={plan.name} plan={plan} />
        ))}
      </div>

      <div className="accordion">
        {items.map((item, i) => (
          <AccordionItem
            key={item.q}
            item={item}
            isOpen={openIndex === i}
            onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
          />
        ))}
      </div>
    </section>
  )
}