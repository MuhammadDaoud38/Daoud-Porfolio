import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

// POST /api/contact — receives portfolio contact form submissions.
// Right now it just logs them; wire this to an email service
// (Resend, Nodemailer + Gmail, etc.) or forward to your n8n webhook.
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {}

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Missing fields' })
  }

  console.log('New portfolio message:', { name, email, message })

  // Example: forward straight into an n8n webhook instead of email code.
  // await fetch('https://your-n8n-instance/webhook/portfolio-contact', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ name, email, message }),
  // })

  res.json({ ok: true })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Contact API running on http://localhost:${PORT}`)
})
