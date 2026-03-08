import { navigationItems } from '../data/portfolioData'
import { useActiveSection } from '../hooks/useActiveSection'

function Navbar() {
  const activeSection = useActiveSection()

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-800/70 bg-slate-950/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#home" className="font-mono text-sm tracking-[0.15em] text-cyan-300">
          AM.dev
        </a>
        <ul className="mx-6 flex flex-1 items-center gap-3 overflow-x-auto whitespace-nowrap text-xs md:justify-center md:gap-6 md:text-sm">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`transition ${
                  activeSection === item.href.replace('#', '')
                    ? 'text-cyan-300'
                    : 'text-slate-300 hover:text-slate-100'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="glow-button rounded-full border border-cyan-300/60 px-3 py-2 text-xs font-medium text-cyan-200 transition hover:border-cyan-200 hover:text-cyan-100"
        >
          Hire Me
        </a>
      </nav>
    </header>
  )
}

export default Navbar
