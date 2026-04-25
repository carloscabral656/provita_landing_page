export function Cta() {
  return (
    <section className="bg-[#0070ea] py-20" id="contato">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
          Pronto para transformar sua saúde?
        </h2>
        <p className="mb-10 text-lg leading-8 text-white/85">
          Escolha o plano ideal para você, sua família ou sua empresa e comece a
          aproveitar todos os benefícios Provita hoje mesmo.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <a
            className="rounded bg-white px-10 py-4 font-semibold text-[#0059bb] transition hover:bg-[#f8f9fa]"
            href="tel:08001234567"
          >
            Falar com Consultor
          </a>
          <a
            className="rounded border border-white/30 px-10 py-4 font-semibold text-white transition hover:bg-white/10"
            href="#beneficios"
          >
            Baixar Tabela de Preços
          </a>
        </div>
      </div>
    </section>
  )
}
