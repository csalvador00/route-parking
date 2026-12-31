import { ArrivedGuide } from './components/ArrivedGuide/index.ts'
import { FeaturedLots } from './components/FeaturedLots/index.ts'
import { Hero } from './components/Hero/index.ts'
import { HowItWorks } from './components/HowItWorks/index.ts'
import { SiteHeader } from './components/SiteHeader/index.ts'
import heroImage from './assets/images/hero-parking.jpg'
import logoWhite from './assets/icon/handyparking-horizontal-branco-transparente.svg'

function App() {
  return (
    <>
      <SiteHeader logoSrc={logoWhite} />
      <main>
        <Hero imageSrc={heroImage} />
        <HowItWorks />
        <ArrivedGuide />
        <FeaturedLots />
      </main>
    </>
  )
}

export default App
