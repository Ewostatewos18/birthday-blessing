import { useScrollReveal } from '../hooks/useScrollReveal'

const stats = [
  { number: 'Countless', label: 'Lives Touched' },
  { number: 'Beyond Measure', label: 'Kindness Given' },
  { number: 'Still Growing', label: 'Impact Created' },
]

export default function ImpactStats() {
  const [ref, visible] = useScrollReveal()

  return (
    <section className="section" aria-label="The blessing of impact">
      <div className="section-inner">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
          <div className="stats-grid">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <span className="stat__number">{s.number}</span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
