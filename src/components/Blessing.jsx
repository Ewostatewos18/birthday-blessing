import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Blessing() {
  const [ref, visible] = useScrollReveal()

  return (
    <section className="section blessing" aria-label="A birthday blessing">
      <div className="section-inner">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
          <span className="eyebrow">A Birthday Blessing</span>
          <div className="blessing__scroll">
            <div className="blessing__text">
              <p>
                May God bless the hands that have helped others, the heart
                that has cared for others, and the vision that continues to
                inspire others.
              </p>
              <p>
                May He give you wisdom when you lead, strength when you
                serve, courage when you face challenges, and peace in every
                season of your life.
              </p>
              <p>
                May the kindness you have given to others return to you in
                ways greater than you can imagine.
              </p>
              <p>
                May God protect your journey, bless the work of your hands,
                and continue to use your life as a blessing to many.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
