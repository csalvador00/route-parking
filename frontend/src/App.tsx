import { ArrivedGuide } from './components/ArrivedGuide/index.ts'
import { BenefitsAbout } from './components/BenefitsAbout/index.ts'
import { FeaturedLots } from './components/FeaturedLots/index.ts'
import { Hero } from './components/Hero/index.ts'
import { FinalMap } from './components/FinalMap/index.ts'
import { OwnerCard } from './components/OwnerCard/index.ts'
import { HowItWorks } from './components/HowItWorks/index.ts'
import { SiteFooter } from './components/SiteFooter/index.ts'
import { SiteHeader } from './components/SiteHeader/index.ts'
import { SideNav } from './components/SideNav/index.ts'
import heroImage from './assets/images/hero-parking.jpg'
import logoWhite from './assets/icon/handyparking-horizontal-branco-transparente.svg'

function App() {
  return (
    <>
      <SiteHeader logoSrc={logoWhite} />
      <SideNav />
      <main>
        <Hero imageSrc={heroImage} />
        <HowItWorks />
        <ArrivedGuide />
        <FeaturedLots />
        <BenefitsAbout />
        <OwnerCard />
        <FinalMap />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
