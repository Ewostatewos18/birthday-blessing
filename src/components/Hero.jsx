import { useMemo } from 'react'
import { Sparkles, ChevronDown } from 'lucide-react'

function Embers() {
  // Deterministic-ish scatter of ember particles; purely decorative.
  const embers = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${(i * 6.3) % 100}%`,
        delay: `${(i * 1.7) % 14}s`,
        duration: `${10 + (i % 6) * 2}s`,
        drift: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 5) * 6)}px`,
      })),
    []
  )

  return (
    <div className="hero__particles">
      {embers.map((e) => (
        <span
          key={e.id}
          className="ember"
          style={{
            left: e.left,
            animationDelay: e.delay,
            animationDuration: e.duration,
            '--drift': e.drift,
          }}
        />
      ))}
    </div>
  )
}

export default function Hero({ onOpen }) {
  return (
    <section className="hero" aria-label="Introduction">
      <Embers />
      <div className="hero__content">
        <span className="eyebrow">
          <Sparkles size={14} strokeWidth={1.5} aria-hidden="true" />
          A Small Blessing for a Remarkable Person
        </span>
        <h1 className="hero__title">
          Happy Birthday,
          <br />
          <em>Shalom</em>
        </h1>
        <p className="hero__subtitle">
          A life that becomes a blessing to others deserves to be celebrated.
        </p>
        <button className="btn-gold" onClick={onOpen}>
          Open Your Blessing
          <span aria-hidden="true">→</span>
        </button>
      </div>
      <div className="hero__scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <ChevronDown size={16} strokeWidth={1.5} />
      </div>
    </section>
  )
}
