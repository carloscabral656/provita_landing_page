import { asset } from '../lib/assets'

export function Hero() {
  return (
    <section id="inicio" className="overflow-hidden bg-[#f8f9fa] pt-32 pb-20 md:pt-48 md:pb-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <p className="mb-4 inline-block rounded-full bg-[#0059bb]/10 px-3 py-1 text-sm font-semibold text-[#0059bb]">
            Excelência em Saúde
          </p>
          <h1 className="mb-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-[#191c1d] md:text-5xl">
            O cuidado que você merece, com a confiança que você precisa.
          </h1>
          <p className="mb-10 max-w-xl text-lg leading-8 text-[#414754]">
            Soluções completas em saúde profissional com atendimento humanizado,
            tecnologia de ponta e uma rede credenciada de alta qualidade.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              className="rounded bg-[#0059bb] px-10 py-4 text-center font-semibold text-white transition hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#0059bb] focus:ring-offset-2"
              href="#beneficios"
            >
              Ver Planos
            </a>
            <a
              className="rounded border border-[#717786] px-10 py-4 text-center font-semibold text-[#0059bb] transition hover:bg-[#f3f4f5] focus:outline-none focus:ring-2 focus:ring-[#0059bb] focus:ring-offset-2"
              href="#contato"
            >
              Nossas Unidades
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[#0059bb]/5 blur-3xl" />
          <div className="relative overflow-hidden rounded-lg border border-[#c1c6d7] shadow-2xl">
            <img
              className="h-[360px] w-full object-cover md:h-[500px]"
              src={asset('hero-doctor.png')}
              alt="Médica em ambiente clínico limpo sorrindo para a câmera"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
