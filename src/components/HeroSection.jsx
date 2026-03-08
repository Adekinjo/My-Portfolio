import { heroData } from '../data/portfolioData'
import Reveal from './Reveal'

function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden pt-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
        <Reveal>
          <p className="font-mono text-sm uppercase tracking-[0.22em] text-cyan-300">Available for opportunities</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-slate-50 md:text-6xl">
            {heroData.name}
          </h1>
          <p className="mt-5 text-xl font-semibold text-slate-200 md:text-2xl">{heroData.title}</p>
          <p className="mt-6 max-w-xl text-slate-300">{heroData.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="glow-button rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-slate-600 px-6 py-3 font-semibold text-slate-100 transition hover:border-cyan-300 hover:text-cyan-200 hover:shadow-[0_0_24px_rgba(34,211,238,0.2)]"
            >
              Contact Me
            </a>
          </div>
        </Reveal>

        <Reveal className="md:justify-self-end">
          <div className="floating-card relative mx-auto w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/50">
            <div className="mb-6 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-300" />
              <span className="h-3 w-3 rounded-full bg-emerald-300" />
            </div>
            <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 font-mono text-xs leading-relaxed text-cyan-200">
{`const engineer = {
  name: 'Adekunle',
  stack: ['Spring Boot', 'React'],
  focus: 'Scalable architecture',
  status: 'Open to opportunities'
}`}
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default HeroSection
