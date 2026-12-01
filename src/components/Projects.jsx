import { projects } from '../data/portfolio.js'
import ProjectCard from './ProjectCard.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative border-t border-white/[0.05]">
      <div className="container-custom">
        <SectionHeading
          number="04"
          eyebrow="Selected projects"
          title="Built to survive real failure, not just a demo."
          description="Two projects that capture the range of my work — from virtualized high-availability clustering to a secure, multi-tier cloud deployment."
        />

        <div className="space-y-7">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
