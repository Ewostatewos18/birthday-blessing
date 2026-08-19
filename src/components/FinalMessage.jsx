import { useScrollReveal } from '../hooks/useScrollReveal'
import RevealMessage from './RevealMessage'

export default function FinalMessage() {
  const [ref, visible] = useScrollReveal()

  return (
    <section className="section final" aria-label="Final message">
      <div ref={ref} className={`section-inner reveal ${visible ? 'is-visible' : ''}`}>
        <div className="final__cake" aria-hidden="true">
          🎂
        </div>
        <h2 className="final__title">Happy Birthday, Shalom.</h2>
        <p className="final__text">
          May this new chapter of your life be filled with purpose, peace,
          wisdom, joy, and abundant blessings.
        </p>
        <p className="final__text emphasis">
          May your life continue to be a blessing to others.
        </p>

        <div className="final__signature">
          <span className="from">With sincere appreciation,</span>
          <span className="name">Afomiya</span>
        </div>

        <p className="final__made-with">Made with gratitude and respect.</p>

        <RevealMessage />
      </div>
    </section>
  )
}
