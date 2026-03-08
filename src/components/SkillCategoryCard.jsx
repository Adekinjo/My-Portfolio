function SkillCategoryCard({ category }) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-cyan-700/70">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400/15 font-mono text-xs font-bold text-cyan-200">
          {category.icon}
        </span>
        <h3 className="text-lg font-semibold text-slate-100">{category.title}</h3>
      </div>
      <ul className="mt-5 flex flex-wrap gap-2">
        {category.items.map((item) => (
          <li key={item} className="rounded-full border border-slate-700 px-3 py-1 text-sm text-slate-300">
            {item}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default SkillCategoryCard
