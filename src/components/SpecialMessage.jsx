import { useScrollReveal } from '../hooks/useScrollReveal'

export default function SpecialMessage() {
  const [ref, visible] = useScrollReveal()

  return (
    <section className="section" aria-label="A special message">
      <div className="section-inner">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
          <span className="eyebrow">For the Good You Do</span>
          <div className="message-card">
            <div className="message-card__quote-mark" aria-hidden="true">
              &ldquo;
            </div>
            <p>
              There are things that cannot be measured by money, titles, or
              achievements. The encouragement you give. The people you help.
              The hope you give to someone who needs it. The opportunities
              you create. The kindness you show when nobody is watching.
            </p>
            <p className="closing-line">
              These are the things that make a life truly meaningful. May you
              always remember that your goodness has an impact far beyond
              what you can see.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
