import { contact } from '../data/portfolioData'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'

const contributions = [
  [0, 1, 2, 3, 2, 1, 0],
  [1, 2, 2, 3, 4, 2, 1],
  [0, 1, 3, 2, 3, 2, 1],
  [1, 2, 4, 4, 3, 2, 0],
  [0, 1, 2, 3, 4, 3, 1],
  [0, 2, 3, 3, 4, 3, 1],
  [1, 1, 2, 2, 3, 2, 0],
  [0, 2, 3, 4, 4, 3, 2],
  [1, 2, 2, 3, 2, 2, 1],
  [0, 1, 2, 4, 3, 2, 1],
  [0, 1, 2, 3, 2, 1, 0],
  [1, 2, 3, 4, 4, 2, 1],
]

const levels = ['bg-slate-800', 'bg-cyan-950', 'bg-cyan-800', 'bg-cyan-600', 'bg-emerald-400']

function GitHubSection() {
  return (
    <section id="github" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle
        eyebrow="Open Source"
        title="GitHub Contributions"
        subtitle="Consistent development habits, incremental shipping, and practical experimentation across full stack projects."
      />
      <Reveal>
        <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-300">Contribution activity snapshot</p>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-cyan-500/50 px-4 py-2 text-sm text-cyan-200 transition hover:border-cyan-300"
            >
              View GitHub Profile
            </a>
          </div>
          <div className="mt-6 overflow-x-auto">
            <div className="inline-flex gap-1">
              {contributions.map((week, weekIndex) => (
                <div key={`week-${weekIndex}`} className="flex flex-col gap-1">
                  {week.map((value, dayIndex) => (
                    <span
                      key={`cell-${weekIndex}-${dayIndex}`}
                      className={`h-3 w-3 rounded-[3px] ${levels[value]} transition hover:scale-125`}
                      aria-label={`Contribution intensity ${value}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-4 text-sm text-slate-300 md:grid-cols-3">
            <p className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">Active repositories and production-focused side projects.</p>
            <p className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">Backend APIs, auth systems, caching, and cloud deployment workflows.</p>
            <p className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">Continuous learning through shipping real products, not toy demos.</p>
          </div>
        </article>
      </Reveal>
    </section>
  )
}

export default GitHubSection
