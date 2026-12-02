
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

type Resource = {
  title: string
  description: string
  href: string
}

function ResourceRow({
  title,
  description,
  href,
}: Resource) {
  return (
    <a
      className="resource-row"
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      <div>
        <h3>
          {title} <ArrowUpRight size={12} />
        </h3>
        <p>{description}</p>
      </div>
    </a>
  )
}

const practiceResources: Resource[] = [
  {
    title: 'HackerRank',
    description:
      'Practice coding problems and prepare for practical exams.',
    href: 'https://www.hackerrank.com/',
  },
]

const fundamentalsResources: Resource[] = [
  {
    title: "CS50's Web Programming",
    description:
      'Learn web development with Python, JavaScript, and hands-on projects.',
    href: 'https://pll.harvard.edu/course/cs50s-web-programming-python-and-javascript',
  },
  {
    title: 'W3Schools',
    description:
      'Quick tutorials and examples for web development technologies.',
    href: 'https://www.w3schools.com/',
  },
  {
    title: 'GitHub',
    description:
      'Explore open-source projects and learn from developers around the world.',
    href: 'https://github.com/',
  },
]

function ResourceCategory({
  title,
  resources,
}: {
  title: string
  resources: Resource[]
}) {
  return (
    <section className="resource-category">
      <h2 className="resource-category-title">{title}</h2>

      <div className="resource-grid">
        {resources.map((resource) => (
          <ResourceRow key={resource.title} {...resource} />
        ))}
      </div>
    </section>
  )
}

export default function ResourcesPage() {
  return (
    <>
      <SectionHeading
        number="05"
        title="Resources"
        subtitle="Websites and learning materials I usually use to assist me in programming and development."
      />

      <ResourceCategory
        title="Practice Platforms"
        resources={practiceResources}
      />

      <ResourceCategory
        title="Developer Fundamentals / CS"
        resources={fundamentalsResources}
      />
    </>
  )
}
