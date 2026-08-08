import './Reviews.css'

const reviewsRow1 = [
  {
    name: 'Zeeshan Ahmad',
    role: 'CEO, Sanomads',
    rating: 5,
    text: 'Daoud built our AI calling agent system end to end reliable, fast, and exactly what our business needed.',
  },
  {
    name: 'Umair Awan',
    role: 'Founder, DigiSparo',
    rating: 5,
    text: 'Daoud built our site fast and it just works, clean React front end, solid backend.',
  },
  {
    name: 'James Whitfield',
    role: 'Operations Director, London, UK',
    rating: 5,
    text: 'Excellent communication across time zones and a genuinely polished final product. Would hire again.',
  },
  {
    name: 'Bilal Iqbal Khokhar',
    role: 'Owner, DukesAutoDetail',
    rating: 5,
    text: 'Responsive, professional, and delivered exactly what we asked for on time.',
  },
  {
    name: 'Rachel Simmons',
    role: 'Wonder Ltd. Owner, Manchester, UK',
    rating: 5,
    text: 'Daoud understood exactly what we needed and delivered a clean, working site ahead of schedule.',
  },
]

const reviewsRow2 = [
  {
    name: 'Daniyal Anwer',
    role: 'Project Manager, Sanomads',
    rating: 5,
    text: 'Blogmads came together smoothly under Daoud\u2019s work clean execution and great attention to detail.',
  },
  {
    name: 'Ahmar',
    role: 'HR Echonet Services',
    rating: 5,
    text: 'One of the most reliable developers I\u2019ve worked with. Highly recommended.',
  },
  {
    name: 'Michael Carter',
    role: 'Product Lead, Austin, USA',
    rating: 5,
    text: 'Top-notch technical work and always available for updates. Made the whole process easy.',
  },
  {
    name: 'Moiz Asif',
    role: 'Ceo Tech Hub Innovation Center, Pakistan',
    rating: 4.5,
    text: 'Good communication and clean code. Would work with him again.',
  },
  {
    name: 'Jessica Turner',
    role: 'Marketing Manager, New York, USA',
    rating: 5,
    text: 'Daoud delivered beyond our expectations and kept the whole project on schedule.',
  },
]

function Stars({ rating }) {
  return (
    <div className="review-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rating ? 'star filled' : 'star'}>
          ★
        </span>
      ))}
    </div>
  )
}

function ReviewCard({ r }) {
  return (
    <div className="review-card">
      <Stars rating={r.rating} />
      <p className="review-text">{r.text}</p>
      <div className="review-author">
        <span className="review-name">{r.name}</span>
        <span className="review-role">{r.role}</span>
      </div>
    </div>
  )
}

export default function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <h2 className="reviews-title">What clients say</h2>

      <div className="reviews-row">
        <div className="reviews-track track-left">
          {[...reviewsRow1, ...reviewsRow1].map((r, i) => (
            <ReviewCard key={`r1-${i}`} r={r} />
          ))}
        </div>
      </div>

      <div className="reviews-row">
        <div className="reviews-track track-right">
          {[...reviewsRow2, ...reviewsRow2].map((r, i) => (
            <ReviewCard key={`r2-${i}`} r={r} />
          ))}
        </div>
      </div>
    </section>
  )
}