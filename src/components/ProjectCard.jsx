function ProjectCard({ project }) {
  return (
    <article className="project-card group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/65 transition hover:border-cyan-700/70">
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={`${project.name} preview`}
          className="h-52 w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-70" />
      </div>
      <div className="space-y-5 p-6">
        <div>
          <h3 className="text-2xl font-semibold text-slate-100">{project.name}</h3>
          <p className="mt-3 text-slate-300">{project.description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="rounded-full bg-slate-800 px-3 py-1 text-xs text-cyan-200">
              {tech}
            </span>
          ))}
        </div>

        <ul className="grid gap-2 text-sm text-slate-300">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="flex gap-5 pt-2 text-sm">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-700 px-4 py-2 text-slate-300 transition hover:border-cyan-400/60 hover:text-cyan-300"
          >
            GitHub
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-700 px-4 py-2 text-slate-300 transition hover:border-cyan-400/60 hover:text-cyan-300"
          >
            Live Demo
          </a>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
