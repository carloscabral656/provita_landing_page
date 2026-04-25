import { exams } from '../data/landingData'
import { asset } from '../lib/assets'

export function Exams() {
  return (
    <section className="bg-white py-20" id="exames">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-16 text-center text-3xl font-bold tracking-tight text-[#191c1d] md:text-4xl">
          Nossos Exames e Diagnósticos
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {exams.map((exam) => (
            <article
              className="group relative h-64 overflow-hidden rounded-lg border border-[#c1c6d7]"
              key={exam.title}
            >
              <img
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                src={asset(exam.image)}
                alt={exam.alt}
                loading="lazy"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="mb-1 text-xl font-semibold text-white">{exam.title}</h3>
                <p className="text-sm leading-6 text-white/80">{exam.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
