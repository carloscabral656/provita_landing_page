import { MaterialIcon } from '../components/MaterialIcon'
import { footerLinks, socialIcons } from '../data/landingData'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-8 py-16 text-left md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <img className="h-14 w-14 rounded object-cover" src="/provita_logo.png" alt="" />
          </div>
          <p className="mb-10 max-w-sm leading-7 text-slate-500">
            Excelência em Saúde Profissional. Oferecendo soluções completas para você e
            sua família com a qualidade que você confia.
          </p>
          <div className="flex gap-4">
            {socialIcons.map((icon) => (
              <a
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 transition hover:bg-[#0059bb] hover:text-white"
                href="#contato"
                key={icon}
                aria-label={icon === 'mail' ? 'Enviar e-mail' : 'Link social Provita'}
              >
                <MaterialIcon className="text-xl">{icon}</MaterialIcon>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-6 font-semibold text-slate-900">Localização</h2>
          <address className="space-y-4 not-italic leading-7 text-slate-500">
            <p>Av. das Nações Unidas, 12901</p>
            <p>Brooklin Novo, São Paulo - SP</p>
            <p>CEP: 04578-000</p>
            <p className="pt-2 font-bold text-[#0059bb]">0800 123 4567</p>
          </address>
        </div>
        <div>
          <h2 className="mb-6 font-semibold text-slate-900">Links Úteis</h2>
          <ul className="space-y-4 leading-7 text-slate-500">
            {footerLinks.map((link) => (
              <li key={link}>
                <a className="transition hover:text-[#0059bb]" href="#inicio">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-8">
        <p className="mx-auto max-w-7xl px-8 text-center text-sm text-slate-500">
          © 2024 Provita. Excelência em Saúde Profissional. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
