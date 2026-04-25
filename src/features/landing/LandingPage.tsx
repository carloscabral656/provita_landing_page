import { About } from './sections/About'
import { Benefits } from './sections/Benefits'
import { Cta } from './sections/Cta'
import { Exams } from './sections/Exams'
import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Partners } from './sections/Partners'

export function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Partners />
        <Exams />
        <About />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
