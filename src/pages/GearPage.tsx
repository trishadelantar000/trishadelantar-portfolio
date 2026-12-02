
import SectionHeading from '../components/SectionHeading'

type GearItem = {
  title: string
  detail: string
  image?: string
}

const gear: GearItem[] = [
  {
    title: 'Laptop',
    detail: 'My everyday laptop for coding and schoolwork.',
    image: `${import.meta.env.BASE_URL}gear/laptop.png`,
  },
  {
    title: 'Monitor',
    detail: 'A larger display for working and multitasking.',
    image: `${import.meta.env.BASE_URL}gear/monitor.png`,
  },
  {
    title: 'Keyboard',
    detail: 'My keyboard for everyday typing and coding.',
    image: `${import.meta.env.BASE_URL}gear/keyboard.png`,
  },
  {
    title: 'Mouse',
    detail: 'A mouse I use for navigation and daily tasks.',
    image: `${import.meta.env.BASE_URL}gear/mouse.png`,
  },
]

function GearCard({ item }: { item: GearItem }) {
  return (
    <article className="gear-card gear-photo-card">
      <div className="gear-photo">
        {item.image && (
          <img
            src={item.image}
            alt={item.title}
            onError={(event) => {
              event.currentTarget.style.display = 'none'
            }}
          />
        )}
      </div>

      <div className="gear-info">
        <h3>{item.title}</h3>
        <p>{item.detail}</p>
      </div>
    </article>
  )
}

export default function GearPage() {
  return (
    <>
      <SectionHeading
        number="04"
        title="Gear"
        subtitle="The devices and everyday tools I use."
      />

      <div className="gear-grid">
        {gear.map((item) => (
          <GearCard key={item.title} item={item} />
        ))}
      </div>
    </>
  )
}
