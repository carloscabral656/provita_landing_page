import { asset } from '../lib/assets'

export function About() {
  return (
    <section className="overflow-hidden bg-[#f8f9fa] py-20" id="sobre">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -bottom-6 -left-6 h-full w-full rounded-lg border-2 border-[#0059bb]/20" />
            <img
              className="relative h-[360px] w-full rounded-lg object-cover shadow-xl md:h-[450px]"
              src={asset('hospital-lobby.png')}
              alt="Recepção moderna de hospital com sala de espera confortável"
              loading="lazy"
            />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#0059bb]">
              Nossa História
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#191c1d] md:text-4xl">
              Dedicação integral à saúde e bem-estar.
            </h2>
            <p className="mb-6 leading-7 text-[#414754]">
              A Provita nasceu com o propósito de transformar a experiência de
              saúde no Brasil. Acreditamos que o cuidado médico deve ser acessível,
              eficiente e, acima de tudo, humano.
            </p>
            <p className="mb-10 leading-7 text-[#414754]">
              Nossa missão é garantir que cada paciente receba um tratamento
              personalizado, focado na prevenção e na qualidade de vida a longo prazo.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-5xl font-extrabold tracking-tight text-[#0059bb]">15k+</p>
                <p className="text-sm font-semibold text-[#414754]">Pacientes Ativos</p>
              </div>
              <div>
                <p className="text-5xl font-extrabold tracking-tight text-[#0059bb]">500+</p>
                <p className="text-sm font-semibold text-[#414754]">Parceiros Credenciados</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
