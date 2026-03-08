import { projects } from '../data/portfolioData'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'
import ProjectCard from './ProjectCard'

function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle
        eyebrow="Portfolio"
        title="Projects"
        subtitle="Selected full stack products with real architecture considerations and production-minded implementation."
      />
      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.name} delay={index * 80}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection
