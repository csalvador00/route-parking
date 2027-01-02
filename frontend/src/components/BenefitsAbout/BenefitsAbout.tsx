import { useEffect, useRef, useState } from 'react'
import garageImage from '../../assets/images/bg-02.png'
import heroImage from '../../assets/images/hero-parking.jpg'
import navigationImage from '../../assets/images/visao-primeira-pessoa.webp'

const benefits = [
  {
    id: 'guaranteed',
    title: 'Reserva garantida',
    description: 'Sua vaga reservada, sem surpresas.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 5 5.6v5.2c0 4.6 3 8 7 10.2 4-2.2 7-5.6 7-10.2V5.6L12 3Z" />
        <path d="m9 11.6 2.2 2.2L15.4 9.6" />
      </svg>
    ),
  },
  {
    id: 'qr',
    title: 'Entrada rápida',
    description: 'Entre direto com o QR Code.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z" />
      </svg>
    ),
  },
  {
    id: 'payment',
    title: 'Pagamento seguro',
    description: 'Pague online com tranquilidade.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
        <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
        <circle cx="12" cy="15.2" r="1.4" />
      </svg>
    ),
  },
] as const

export function BenefitsAbout() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect() } }, { threshold: 0.2 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])
  return (
    <section id="beneficios" ref={sectionRef} className={isVisible ? 'benefits-about is-visible' : 'benefits-about'} aria-labelledby="about-title">
      <div className="benefits-about-content">
        <div className="benefits-row">
          {benefits.map((benefit) => (
            <article className="benefit-item" key={benefit.id}>
              <span className="benefit-icon">{benefit.icon}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>

        <div className="about-block" id="sobre">
          <div className="about-collage">
            <img className="about-photo about-photo-main" src={garageImage} alt="" />
            <img className="about-photo about-photo-tall" src={navigationImage} alt="" />
            <img className="about-photo about-photo-wide" src={heroImage} alt="" />
          </div>

          <div className="about-text">
            <p className="about-kicker">Sobre nós</p>
            <h2 className="about-title" id="about-title">
              Estacionar na cidade ficou <span>mais fácil.</span>
            </h2>
            <p className="about-description">
              A HandyParking conecta você às melhores vagas da cidade.
              Reserve antes de sair, chegue sem estresse e aproveite o seu
              destino.
            </p>
            <div className="about-features">
              <div className="about-feature">
                <span className="about-feature-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="4" y="4" width="6" height="6" rx="1" />
                    <rect x="14" y="4" width="6" height="6" rx="1" />
                    <rect x="4" y="14" width="6" height="6" rx="1" />
                    <path d="M14 14h3v3h-3zM20 17v3h-3" />
                  </svg>
                </span>
                <strong>
                  Reserva
                  <br />
                  com QR Code
                </strong>
              </div>
              <div className="about-feature">
                <span className="about-feature-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="6" cy="18" r="2.4" />
                    <circle cx="18" cy="6" r="2.4" />
                    <path d="M6 15.6V11a3 3 0 0 1 3-3h6.6" strokeDasharray="3 3" />
                  </svg>
                </span>
                <strong>
                  Rota interna
                  <br />
                  até a vaga
                </strong>
              </div>
            </div>
            <a className="about-button" href="#about">
              Conheça a HandyParking →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
