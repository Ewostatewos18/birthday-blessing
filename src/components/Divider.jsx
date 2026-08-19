import { Flame } from 'lucide-react'

export default function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <Flame className="divider__flame" strokeWidth={1.5} />
    </div>
  )
}
