import Reveal from './Reveal'
import resumePdf from '../assets/Adekunle_Muritala_Resume_Final_With_Project_URLs.pdf'

function ResumeSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <Reveal>
        <div className="rounded-2xl border border-cyan-700/40 bg-gradient-to-r from-cyan-500/10 to-emerald-500/5 p-8 text-center">
          <h2 className="text-2xl font-semibold text-slate-100">Resume</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">
            Download my latest resume to review projects, technical strengths, and engineering experience.
          </p>
          <a
            href={resumePdf}
            download
            className="glow-button mt-6 inline-flex rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Download Resume
          </a>
        </div>
      </Reveal>
    </section>
  )
}

export default ResumeSection
