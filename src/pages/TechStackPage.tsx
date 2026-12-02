import SectionHeading from '../components/SectionHeading'

const technologies = [
  { name: 'HTML', icon: 'html5/html5-original.svg' },
  { name: 'CSS', icon: 'css3/css3-original.svg' },
  { name: 'JavaScript', icon: 'javascript/javascript-original.svg' },
  { name: 'TypeScript', icon: 'typescript/typescript-original.svg' },
  { name: 'React', icon: 'react/react-original.svg' },
  { name: 'Tailwind CSS', icon: 'tailwindcss/tailwindcss-original.svg' },
  { name: 'Java', icon: 'java/java-original.svg' },
  { name: 'C++', icon: 'cplusplus/cplusplus-original.svg' },
]

export default function TechStackPage() {
  return <>
    <SectionHeading number="06" title="Tech Stack" subtitle="Technologies I’m learning and working with." />
    <div className="stack-grid stack-logo-grid">
      {technologies.map((technology, index) => (
        <article className="stack-item stack-logo-item" key={technology.name}>
          <span className="stack-index">{String(index + 1).padStart(2, '0')}</span>
          <img className="tech-logo" src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${technology.icon}`} alt={`${technology.name} logo`} loading="lazy" />
          <span>{technology.name}</span>
        </article>
      ))}
    </div>
  </>
}
