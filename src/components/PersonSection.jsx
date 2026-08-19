import { useScrollReveal } from '../hooks/useScrollReveal'

export default function PersonSection() {
  const [ref, visible] = useScrollReveal()

  return (
    <section className="section" aria-label="The person behind the title">
      <div
        ref={ref}
        className={`section-inner reveal ${visible ? 'is-visible' : ''}`}
      >
        <div className="person__lines">
          <p>Some people teach with words.</p>
          <p className="accent-line">Others teach through the way they live.</p>
          <p>
            Your kindness, generosity, and compassion remind us that true
            leadership is not only about what we achieve, but about how many
            lives become better because we were there.
          </p>
        </div>
      </div>
    </section>
  )
}
