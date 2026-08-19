import { useState } from 'react'
import { Feather } from 'lucide-react'

export default function RevealMessage() {
  const [open, setOpen] = useState(false)

  return (
    <div className="reveal-block">
      {!open ? (
        <>
          <button
            className="wax-seal"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="one-last-thing"
          >
            <Feather strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only">Open: One Last Thing</span>
          </button>
          <span className="reveal-block__prompt" aria-hidden="true">
            One Last Thing&hellip;
          </span>
        </>
      ) : (
        <div id="one-last-thing" className="reveal-block__note reveal-enter">
          <p>
            Thank you for reminding us that success is not only about how
            far we go, but also about how many people we help along the
            way.
          </p>
        </div>
      )}
    </div>
  )
}
