import { ArrowDown, ArrowUpRight } from 'lucide-react'
import HobbiesSection from '../components/sections/HobbiesSection'
import ProjectsSection from '../components/sections/ProjectsSection'
import ExperienceSection from '../components/sections/ExperienceSection'

export default function HomePage() {
  return <div className="coupon-page">
    <section className="hero section-wrap">
      <div className="hero-visual">
        <div className="portrait-frame">
          <img
            src={`${import.meta.env.BASE_URL}trisha.jpg`}
            alt="Portrait of Trisha Delantar"
          />
        </div>
      </div>

      <div className="hero-copy">
        <h1>Trisha Delantar</h1>
        <h2>A Student Developer</h2>
        <p className="intro">I'm a second year Computer Science student at Catanduanes State University. I build my ideas to life with code, and these days I'm interested in application development.</p>
        <div className="hero-tags"><span>learn to earn</span><span>live, laugh, love</span></div>

        <a className="scroll-link" href="#hobbies">Scroll to explore <ArrowDown size={15} /></a>
      </div>
    </section>

    <div className="hero-footer section-wrap"><span>Based in the Philippines</span><span className="footer-line" /></div>

    <HobbiesSection />
    <ProjectsSection />
    <ExperienceSection />

    <footer className="site-footer section-wrap">
      <div><span className="footer-kicker">Are you loaded?</span><h2>Let’s make<br /><em>something cool.</em></h2></div>
      <a className="contact-link" href="trishadelantar6@gmail.com">Get in touch <ArrowUpRight size={16} /></a>
      <div className="footer-bottom"><span>CC104 Final Project</span><a href="#home">Back to top ↑</a></div>
    </footer>
  </div>
}
