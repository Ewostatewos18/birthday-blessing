import { useEffect, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const photos = [
  '/shalom-photo-1.png',
  '/shalom-photo-2.png',
  '/shalom-photo-3.png',
  '/shalom-photo-4.png',
]

export default function PersonSection() {
  const [ref, visible] = useScrollReveal()
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % photos.length)
    }, 2500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="section" aria-label="The person behind the title">
      <div
        ref={ref}
        className={`section-inner reveal ${visible ? 'is-visible' : ''}`}
      >
        <div className="person__photo-carousel" aria-label="Shalom photo gallery">
          {photos.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Shalom portrait ${index + 1}`}
              className={`person__photo ${index === activeIndex ? 'is-active' : ''}`}
            />
          ))}
        </div>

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
