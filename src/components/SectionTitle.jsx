function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <header className="mb-10">
      <p className="font-mono text-sm uppercase tracking-[0.25em] text-cyan-300">{eyebrow}</p>
      <span className="mt-3 block h-px w-20 bg-gradient-to-r from-cyan-300 to-transparent" aria-hidden="true" />
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-100 md:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-4 max-w-2xl text-slate-300">{subtitle}</p> : null}
    </header>
  )
}

export default SectionTitle
