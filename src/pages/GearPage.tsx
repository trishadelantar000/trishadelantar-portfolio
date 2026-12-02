
import SectionHeading from '../components/SectionHeading'

type GearItem = {
  title: string
  detail: string
  image?: string
}

const gear: GearItem[] = [
  {
    title: 'Laptop',
    detail: 'GIGABYTE GAMING A16 CMH',
    image: '/gear/laptop.png',
  },
  {
    title: 'Monitor',
    detail: 'SOON',
    image: '/gear/monitor.png',
  },
  {
    title: 'Keyboard',
    detail: 'METOO Z55',
    image: '/gear/keyboard.png',
  },
  {
    title: 'Mouse',
    detail: 'SMAILWOLF M3 PRO',
    image: '/gear/mouse.png',
  },
]

function GearCard({ item }: { item: GearItem }) {
  return (
    <article className="gear-card gear-photo-card">
      <div className="gear-photo">
        <img
          src={item.image}
          alt={item.title}
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />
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
