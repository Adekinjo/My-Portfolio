import { experience } from '../data/portfolioData'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'

function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle
        eyebrow="Experience"
        title={experience.role}
        subtitle="Hands-on project delivery across backend architecture, API security, and frontend development."
      />
      <Reveal>
        <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <ul className="grid gap-3 text-slate-300">
            {experience.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-cyan-300" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </Reveal>
    </section>
  )
}

export default ExperienceSection
