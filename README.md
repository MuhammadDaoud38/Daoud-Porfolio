# Muhammad Daoud — Portfolio

React (Vite) frontend + Node.js/Express backend for the contact form.

## Run the frontend

```bash
npm install
npm run dev
```

Opens on http://localhost:5173

## Run the backend (contact form API)

In a second terminal:

```bash
cd server
npm install
npm start
npx kill-port 5000
```

Runs on http://localhost:5000 — the frontend proxies `/api/contact` to it in dev.

## Structure

```
src/
  components/
    CursorGlow.jsx   -> the colored "gas" that trails the mouse (signature effect)
    Nav.jsx
    Hero.jsx
    Clients.jsx      -> companies/clients strip
    Services.jsx
    Projects.jsx     -> project cards, edit names/links here
    Contact.jsx      -> form + email/WhatsApp buttons
  App.jsx
  index.css          -> colors, fonts, tokens
server/
  index.js           -> POST /api/contact
```

## Customize

- Colors/fonts: `src/index.css` (`:root` variables at the top).
- Projects/clients: edit the arrays at the top of `Projects.jsx` and `Clients.jsx`.
- Contact form currently logs submissions to the server console — wire it to
  an email service or your n8n webhook (see the comment in `server/index.js`).

## Deploy

Frontend: `npm run build` → deploy the `dist/` folder to Vercel/Netlify.
Backend: deploy `server/` to Render/Railway, and point the frontend's
`fetch('/api/contact')` at that URL in production.
