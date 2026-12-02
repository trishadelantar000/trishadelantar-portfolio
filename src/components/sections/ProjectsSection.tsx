import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../SectionHeading'

function ProjectRow({ number, title, type, description, tags }: { number: string; title: string; type: string; description: string; tags: string[] }) {
  return (
    <article className="project-row">
      <span className="project-number">{number}</span>
      <div className="project-main">
        <div className="project-title-line"><h3>{title}</h3><span className="project-type">{type}</span></div>
        <p>{description}</p>
        <div className="project-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>
      <ArrowUpRight className="project-arrow" size={17} />
    </article>
  )
}

export default function ProjectsSection() {
  return (
    <section className="content-section section-wrap" id="projects">
      <SectionHeading number="02" title="Projects" subtitle="A few things I’ve worked on." />
      <div className="project-list">
        <ProjectRow number="001" title="Portfolio Website" type="Personal / School project" description="A personal website to share my background, projects, skills, and the things I’m learning." tags={['React', 'TypeScript', 'Tailwind CSS']} />
        <ProjectRow number="002" title="Creeper" type="School project" description="A simple system to store data." tags={['Java', 'In progress']} />
        <ProjectRow number="003" title="Room-Mapper" type="Collaborative project" description="An application for mapping and navigating rooms." tags={['Laravel', 'On hold']} />
      </div>
    </section>
  )
}
