import { navigationItems, contact } from '../data/portfolioData'

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-slate-400">© {new Date().getFullYear()} Adekunle Muritala. All rights reserved.</p>
        <ul className="flex flex-wrap gap-4 text-sm text-slate-300">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="transition hover:text-cyan-300">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex gap-4 text-sm">
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            className="text-slate-300 transition hover:text-cyan-300"
          >
            GitHub
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-slate-300 transition hover:text-cyan-300"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
