import { BriefcaseBusiness } from 'lucide-react'
import SectionHeading from '../SectionHeading'

export default function ExperienceSection() {
  return (
    <section className="content-section section-wrap" id="experience">
      <SectionHeading number="03" title="Experience" subtitle="My journey so far." />
      <div className="experience-card">
        <div className="experience-mark"><BriefcaseBusiness size={19} /></div>
        <div>
          <p className="experience-date">PRESENT</p>
          <h3>Student Developer</h3>
          <p className="muted">Learning through coursework, personal projects, and hands-on practice.</p>
        </div>
        <span className="experience-status">In progress</span>
      </div>
    </section>
  )
}
