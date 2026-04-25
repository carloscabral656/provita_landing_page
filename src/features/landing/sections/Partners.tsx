import { MaterialIcon } from '../components/MaterialIcon'
import { partners } from '../data/landingData'
import { asset } from '../lib/assets'

export function Partners() {
  return (
    <section className="bg-[#f8f9fa] py-20" id="parceiros">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="mb-2 text-3xl font-bold tracking-tight text-[#191c1d] md:text-4xl">
              Rede de Parceiros
            </h2>
            <p className="text-[#414754]">Encontre os melhores profissionais próximos a você.</p>
          </div>
          <label className="relative block w-full md:w-96">
            <span className="sr-only">Buscar parceiro</span>
            <MaterialIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-[#717786]">
              search
            </MaterialIcon>
            <input
              className="w-full rounded border border-[#c1c6d7] bg-white py-3 pl-12 pr-4 outline-none transition focus:ring-2 focus:ring-[#0059bb]"
              placeholder="Buscar por especialidade ou nome..."
              type="search"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner) => (
            <article
              className="rounded-lg border border-[#c1c6d7] bg-white p-4 transition hover:border-[#0059bb]"
              key={partner.name}
            >
              <div className="mb-4 flex items-center gap-4">
                <img
                  className="h-14 w-14 rounded-full border border-[#c1c6d7] object-cover"
                  src={asset(partner.image)}
                  alt={partner.alt}
                  loading="lazy"
                />
                <div>
                  <h3 className="font-semibold text-[#191c1d]">{partner.name}</h3>
                  <p className="text-sm text-[#0059bb]">{partner.specialty}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm leading-6 text-[#414754]">
                <p className="flex items-center gap-2">
                  <MaterialIcon className="text-base">call</MaterialIcon>
                  {partner.phone}
                </p>
                <p className="flex items-start gap-2">
                  <MaterialIcon className="mt-1 text-base">location_on</MaterialIcon>
                  {partner.address}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
