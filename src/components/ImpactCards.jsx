import { Heart, HandHelping, Sprout, Star } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const qualities = [
  {
    icon: Heart,
    title: 'Compassion',
    text: 'Caring for people who need someone to stand beside them.',
  },
  {
    icon: HandHelping,
    title: 'Generosity',
    text: 'Giving not because you have to, but because you have a heart that wants to help.',
  },
  {
    icon: Sprout,
    title: 'Leadership',
    text: 'Inspiring others to grow, dream bigger, and become better.',
  },
  {
    icon: Star,
    title: 'Service',
    text: "Using your time, knowledge, and resources to make someone else's life better.",
  },
]

function ImpactCard({ icon: Icon, title, text, delay }) {
  const [ref, visible] = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`impact-card reveal reveal-delay-${delay} ${visible ? 'is-visible' : ''}`}
    >
      <Icon className="impact-card__icon" strokeWidth={1.4} aria-hidden="true" />
      <h3 className="impact-card__title">{title}</h3>
      <p className="impact-card__text">{text}</p>
    </div>
  )
}

export default function ImpactCards() {
  const [headRef, headVisible] = useScrollReveal()

  return (
    <section className="section" aria-label="His impact">
      <div className="section-inner">
        <div ref={headRef} className={`reveal ${headVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">What We See In You</span>
          <h2 className="section-heading">A Life That Gives</h2>
        </div>
        <div className="impact-grid">
          {qualities.map((q, i) => (
            <ImpactCard key={q.title} {...q} delay={(i % 4) + 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
