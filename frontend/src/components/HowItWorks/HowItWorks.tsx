import { useEffect, useRef, useState } from 'react'
import phoneSearch from '../../assets/images/celular-pesquisa-vaga.png'
import qrExample from '../../assets/images/qr-reserva-exemplo.png'

const steps = [
  {
    number: '01',
    title: 'Procurar',
    description: 'Busque pelo destino ou endereço.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Encontre a vaga',
    description: 'Compare preços e avaliações.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" />
        <circle cx="12" cy="10" r="2.6" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Reservar',
    description: 'Escolha data, horário e pague online.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Chegue com calma',
    description: 'Sua vaga fica reservada para você.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </svg>
    ),
  },
  {
    number: '05',
    title: 'Apresente o QR Code',
    description: 'Entre e estacione sem filas.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <path d="M14 14h3v3h-3zM21 14v.01M14 21v.01M18 18h3v3h-3z" />
      </svg>
    ),
  },
] as const

export function HowItWorks() {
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
      id="reservar"
      ref={sectionRef}
      className={isVisible ? 'how-it-works is-visible' : 'how-it-works'}
      aria-labelledby="how-it-works-title"
    >
      <div className="how-it-works-content">
        <header className="how-it-works-header">
          <p className="how-it-works-kicker">Como funciona:</p>
          <h2 className="how-it-works-title" id="how-it-works-title">
            Reservar é <span>simples.</span>
          </h2>
        </header>

        <div className="how-it-works-layout">
          <ol className="how-it-works-steps">
            {steps.map((step) => (
              <li className="how-it-works-step" key={step.number}>
                <span className="how-it-works-step-icon">{step.icon}</span>
                <span className="how-it-works-step-number">{step.number}</span>
                <h3 className="how-it-works-step-title">{step.title}</h3>
                <p className="how-it-works-step-description">{step.description}</p>
              </li>
            ))}
          </ol>

          <img
            className="how-it-works-phone"
            src={phoneSearch}
            alt="Celular com a pesquisa de vaga do HandyParking"
          />

          <div className="how-it-works-route" aria-hidden="true">
            <svg viewBox="0 0 560 110" preserveAspectRatio="none">
              <path d="M6 84 C 120 20, 240 108, 360 62 S 500 30, 540 44" />
            </svg>
            <span className="how-it-works-route-pin" />
            <span className="how-it-works-route-label">Sua vaga</span>
          </div>

          <aside className="reservation-card" aria-label="Exemplo de reserva confirmada">
            <p className="reservation-card-status">
              <span className="reservation-card-status-mark" aria-hidden="true" />
              Reserva confirmada
            </p>
            <h3 className="reservation-card-name">Garagem Paulista</h3>
            <p className="reservation-card-address">Av. Paulista, 1000 — São Paulo</p>
            <div className="reservation-card-times">
              <p>
                <span>Entrada</span>
                Hoje, 10:00
              </p>
              <p>
                <span>Saída</span>
                Hoje, 12:00
              </p>
            </div>
            <img
              className="reservation-card-qr"
              src={qrExample}
              alt="QR Code ilustrativo da reserva"
            />
            <p className="reservation-card-action">Apresente na entrada</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
