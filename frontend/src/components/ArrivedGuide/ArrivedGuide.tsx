import { useEffect, useRef, useState } from 'react'
import driverView from '../../assets/images/visao-primeira-pessoa.webp'
import routeMap from '../../assets/images/rota-interna-nivel2.webp'
import routeArrow from '../../assets/images/seta-rota.png'

const benefits = [
  {
    title: 'Rota interna',
    text: 'Trajeto guiado passo a passo dentro do estacionamento.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="19" r="2.5" /><circle cx="18" cy="5" r="2.5" /><path d="M6 16.5v-3a3 3 0 0 1 3-3h6a3 3 0 0 0 3-3" /></svg>
    ),
  },
  {
    title: 'Vaga destacada',
    text: 'Sua vaga aparece em destaque no mapa, sem voltas.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
    ),
  },
  {
    title: 'Aviso de distância',
    text: 'Alertas de proximidade para você estacionar com tranquilidade.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15L6 16z" /><path d="M10 21a2.2 2.2 0 0 0 4 0" /></svg>
    ),
  },
]

export function ArrivedGuide() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="chegou"
      ref={sectionRef}
      className={isVisible ? 'arrived-guide is-visible' : 'arrived-guide'}
      aria-labelledby="arrived-guide-title"
    >
      <div className="arrived-guide-content">
        <div className="arrived-guide-panel">
          <div className="arrived-guide-text">
            <h2 className="arrived-guide-title" id="arrived-guide-title">
              Chegou?
              <span className="is-yellow">A gente te guia até a <em>vaga.</em></span>
            </h2>
            <p className="arrived-guide-description">
              Nada de voltas sem fim. Depois que você entra no estacionamento, o HandyParking mostra o caminho interno até a sua vaga, passo a passo, em tempo real.
            </p>
            <ul className="arrived-guide-benefits">
              {benefits.map((benefit) => (
                <li key={benefit.title}>
                  <span className="arrived-guide-benefit-icon">{benefit.icon}</span>
                  <span>
                    <strong>{benefit.title}</strong>
                    <small>{benefit.text}</small>
                  </span>
                </li>
              ))}
            </ul>
            <span className="arrived-guide-dots" aria-hidden="true"><i /><i /><i /></span>
          </div>

          <div className="arrived-guide-visual">
            <div className="arrived-guide-map">
              <img src={routeMap} alt="Mapa da rota interna do estacionamento no Nível 2, da entrada até a sua vaga" />
              {isVisible && (
              <svg className="arrived-guide-route-line" viewBox="0 0 1000 690" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="100" strokeDasharray="100" strokeDashoffset="100" d="M157 543 H255 Q285 543 285 500 V390 Q285 335 340 335 H720 Q765 335 765 290 V240">
                  <animate attributeName="stroke-dashoffset" dur="10s" repeatCount="indefinite" calcMode="linear" values="100;0;0;100" keyTimes="0;0.35;0.425;1" />
                  <animate attributeName="opacity" dur="10s" repeatCount="indefinite" values="1;1;0;0" keyTimes="0;0.35;0.425;1" />
                </path>
                <image className="arrived-guide-route-arrow" href={routeArrow} x="-28" y="-19" width="36" height="37">
                  <animateMotion dur="10s" repeatCount="indefinite" rotate="auto" calcMode="linear" keyPoints="0;1;1;0;0" keyTimes="0;0.35;0.5;0.501;1" path="M157 543 H255 Q285 543 285 500 V390 Q285 335 340 335 H720 Q765 335 765 290 V240" />
                  <animate attributeName="opacity" dur="10s" repeatCount="indefinite" values="1;1;0;0" keyTimes="0;0.35;0.425;1" />
                </image>
              </svg>
              )}
              <span className="arrived-guide-pin-pulse" aria-hidden="true" />
              <span className="arrived-guide-spot-pulse" aria-hidden="true" />
            </div>
            <figure className="arrived-guide-view">
              <img src={driverView} alt="Visão do motorista seguindo a rota interna até a vaga" />
              <figcaption className="arrived-guide-alert">
                <span className="arrived-guide-alert-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M5 20v-6a4 4 0 0 1 4-4h8" /><path d="m13 5 5 5-5 5" /></svg>
                </span>
                <span className="arrived-guide-alert-text">
                  <strong>Sua vaga em 40 m,</strong>
                  <span>vire à direita</span>
                  <i aria-hidden="true" />
                </span>
                <span className="arrived-guide-alert-chevron" aria-hidden="true">›</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
