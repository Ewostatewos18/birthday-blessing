import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

/**
 * A quiet, elegant music toggle.
 *
 * No audio file ships with this project (so the site never depends on
 * an external asset that could fail to load). If you'd like background
 * music, drop a file at /public/blessing-music.mp3 and this component
 * will play it automatically — browsers block autoplay, so playback
 * only ever starts from this explicit click, never on page load.
 */
export default function MusicToggle() {
  const [isOn, setIsOn] = useState(false)
  const [hasSource, setHasSource] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = new Audio('/blessing-music.mp3')
    audio.loop = true
    audio.volume = 0.35

    // Only enable the button's audio behavior if the file actually exists.
    const handleCanPlay = () => setHasSource(true)
    audio.addEventListener('canplaythrough', handleCanPlay)
    audioRef.current = audio

    return () => {
      audio.removeEventListener('canplaythrough', handleCanPlay)
      audio.pause()
    }
  }, [])

  const toggle = () => {
    if (!hasSource || !audioRef.current) {
      setIsOn((prev) => !prev)
      return
    }
    if (isOn) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(() => {})
    }
    setIsOn((prev) => !prev)
  }

  return (
    <button
      className="music-toggle"
      onClick={toggle}
      aria-pressed={isOn}
      aria-label={isOn ? 'Turn music off' : 'Turn music on'}
    >
      {isOn ? (
        <Volume2 strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <VolumeX strokeWidth={1.5} aria-hidden="true" />
      )}
    </button>
  )
}
