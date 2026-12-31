import { Hero } from './components/Hero/index.ts'
import { SiteHeader } from './components/SiteHeader/index.ts'
import heroImage from './assets/images/hero-parking.jpg'
import logoWhite from './assets/icon/handyparking-horizontal-branco-transparente.svg'

function App() {
  return (
    <>
      <SiteHeader logoSrc={logoWhite} />
      <main>
        <Hero imageSrc={heroImage} />
      </main>
    </>
  )
}

export default App
