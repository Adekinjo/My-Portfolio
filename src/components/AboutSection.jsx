import { aboutData } from '../data/portfolioData'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'

const aboutItems = [
  { key: 'Background', value: aboutData.background },
  { key: 'Skills', value: aboutData.skills },
  { key: 'Career Goals', value: aboutData.goals },
  { key: 'Education', value: aboutData.education },
]

function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle
        eyebrow="About"
        title="About Me"
        subtitle="I build software with a backend-first mindset and strong product execution across the full stack."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {aboutItems.map((item) => (
          <Reveal
            key={item.key}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-cyan-700/70"
          >
            <h3 className="text-lg font-semibold text-slate-100">{item.key}</h3>
            <p className="mt-3 text-slate-300">{item.value}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default AboutSection
