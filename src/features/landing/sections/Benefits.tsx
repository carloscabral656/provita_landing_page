import { MaterialIcon } from '../components/MaterialIcon'
import { benefits } from '../data/landingData'

export function Benefits() {
  return (
    <section className="bg-white py-20" id="beneficios">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#191c1d] md:text-4xl">
            Benefícios Exclusivos Provita
          </h2>
          <p className="mx-auto max-w-2xl leading-7 text-[#414754]">
            Desenvolvemos uma estrutura completa para garantir sua tranquilidade e
            bem-estar em todos os momentos.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {benefits.map((benefit) => (
            <article
              className="group rounded-lg border border-[#c1c6d7] bg-white p-6 transition hover:shadow-md"
              key={benefit.title}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded bg-[#0059bb]/10 transition-colors group-hover:bg-[#0059bb]">
                <MaterialIcon className="text-[#0059bb] group-hover:text-white">
                  {benefit.icon}
                </MaterialIcon>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-[#191c1d]">{benefit.title}</h3>
              <p className="leading-7 text-[#414754]">{benefit.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
