import './Services.css'

const services = [
  {
    title: 'Agentic AI',
    desc: 'Autonomous AI agents powered by LangChain, OpenAI, and automate workflows and business processes.',
  },
  {
    title: 'AI Automation & Workflow',
    desc: 'n8n, Zapier and Make workflows for lead generation, email outreach, and content pipelines.',
  },
  {
    title: 'Web Development',
    desc: 'Responsive, high-performance web applications built with React, Node.js, Express.js, MongoDB, and SQL.',
  },
  {
    title: 'App Development',
    desc: 'Full-stack app development with modern UI, scalable backends, and seamless integrations.',
  },
]

export default function Services() {
  return (
    <section className="services">
      <h2 className="services-title">
        Collaborate on systems and products
        <br />
        that create real impact.
      </h2>
      <div className="services-grid">
        {services.map((s) => (
          <div className="service-card" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}