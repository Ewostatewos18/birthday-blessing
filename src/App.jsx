import { useRef } from 'react'
import Hero from './components/Hero'
import Divider from './components/Divider'
import PersonSection from './components/PersonSection'
import ImpactCards from './components/ImpactCards'
import SpecialMessage from './components/SpecialMessage'
import Blessing from './components/Blessing'
import ImpactStats from './components/ImpactStats'
import FinalMessage from './components/FinalMessage'
import MusicToggle from './components/MusicToggle'

export default function App() {
  const nextRef = useRef(null)

  const handleOpen = () => {
    nextRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="app">
      <div className="blessing-thread" aria-hidden="true" />
      <Hero onOpen={handleOpen} />

      <div ref={nextRef}>
        <PersonSection />
      </div>
      <Divider />
      <ImpactCards />
      <Divider />
      <SpecialMessage />
      <Divider />
      <Blessing />
      <Divider />
      <ImpactStats />
      <FinalMessage />

      <MusicToggle />
    </div>
  )
}
