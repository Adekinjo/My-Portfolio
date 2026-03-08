import { useState } from 'react'
import { contact } from '../data/portfolioData'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'

function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle
        eyebrow="Contact"
        title="Let’s Build Something Valuable"
        subtitle="Open to full stack engineering opportunities, backend-focused roles, and product-minded collaborations."
      />
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <label className="grid gap-2 text-sm text-slate-200" htmlFor="name">
              Name
              <input
                id="name"
                name="name"
                required
                className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
              />
            </label>
            <label className="grid gap-2 text-sm text-slate-200" htmlFor="email">
              Email
              <input
                id="email"
                name="email"
                type="email"
                required
                className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
              />
            </label>
            <label className="grid gap-2 text-sm text-slate-200" htmlFor="message">
              Message
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
              />
            </label>
            <button
              type="submit"
              className="glow-button rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Send Message
            </button>
            {submitted ? <p className="text-sm text-emerald-300">Thanks. I will get back to you soon.</p> : null}
          </form>
        </Reveal>

        <Reveal>
          <aside className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h3 className="text-xl font-semibold text-slate-100">Direct Contact</h3>
            <ul className="mt-5 space-y-4 text-slate-300">
              <li>
                <span className="block text-xs uppercase tracking-[0.15em] text-slate-400">Email</span>
                <a className="text-cyan-300 transition hover:text-cyan-200" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-[0.15em] text-slate-400">LinkedIn</span>
                <a
                  className="text-cyan-300 transition hover:text-cyan-200"
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  {contact.linkedin}
                </a>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-[0.15em] text-slate-400">GitHub</span>
                <a
                  className="text-cyan-300 transition hover:text-cyan-200"
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  {contact.github}
                </a>
              </li>
            </ul>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}

export default ContactSection
