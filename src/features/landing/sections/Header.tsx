import { navItems } from '../data/landingData'

export function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-100 bg-white/90 backdrop-blur-md">
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6"
        aria-label="Navegação principal"
      >
        <a className="flex items-center gap-2" href="#inicio" aria-label="Provita">
          <img className="h-14 w-14 rounded-lg object-cover" src="/provita_logo.png" alt="" />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              className={
                item.active
                  ? 'border-b-2 border-[#0059bb] pb-1 text-sm font-semibold text-[#0059bb]'
                  : 'text-sm font-semibold text-slate-600 transition-colors hover:text-[#0059bb]'
              }
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          className="rounded px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0070ea] focus:outline-none focus:ring-2 focus:ring-[#0059bb] focus:ring-offset-2"
          href="#contato"
          style={{ backgroundColor: '#0059bb' }}
        >
          Agendar Consulta
        </a>
      </nav>
    </header>
  )
}
