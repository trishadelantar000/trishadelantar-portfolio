
import type { ReactNode } from 'react'
import { Camera, Gamepad2, Headphones, PartyPopper } from 'lucide-react'
import SectionHeading from '../SectionHeading'

function HobbyCard({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <article className="hobby-card">
      <div className="card-icon">{icon}</div>
      <span className="card-corner">↗</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default function HobbiesSection() {
  return (
    <section className="content-section section-wrap" id="hobbies">
      <SectionHeading number="01" title="Hobbies" subtitle="Things I enjoy outside the screen." />
      <div className="hobby-grid">
        <HobbyCard icon={<Gamepad2 />} title="Gaming" description="Playing open world games and meeting friends from all over the world." />
        <HobbyCard icon={<PartyPopper />} title="Having fun" description="Doing things that make me happy." />
        <HobbyCard icon={<Headphones />} title="Music" description="Iced Coffee o Mango Shake?" />
      </div>
    </section>
  )
}
