const stackIcons = [
  { name: 'Java', short: 'JV' },
  { name: 'Spring Boot', short: 'SB' },
  { name: 'React', short: 'RE' },
  { name: 'JavaScript', short: 'JS' },
  { name: 'Docker', short: 'DK' },
  { name: 'MySQL', short: 'MY' },
  { name: 'Redis', short: 'RD' },
  { name: 'AWS', short: 'AW' },
  { name: 'Git', short: 'GT' },
  { name: 'PostgreSQL', short: 'PG' },
]

function TechStackIcons() {
  return (
    <div className="mb-10 flex flex-wrap gap-3">
      {stackIcons.map((item) => (
        <span
          key={item.name}
          className="group inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-200 transition hover:-translate-y-0.5 hover:border-cyan-500/70"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-cyan-400/15 font-mono text-[10px] font-semibold text-cyan-200">
            {item.short}
          </span>
          {item.name}
        </span>
      ))}
    </div>
  )
}

export default TechStackIcons
