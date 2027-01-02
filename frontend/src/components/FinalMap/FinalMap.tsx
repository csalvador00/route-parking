import { useEffect, useRef, useState } from 'react'
import symbolNavy from '../../assets/icon/handyparking-simbolo.svg'
import symbolWhite from '../../assets/icon/handyparking-simbolo-branco.svg'

const spots = [
  { id: 'paulista', name: 'Garagem Paulista', detail: '500 m • R$ 12/h', tone: 'wine', x: '59%', y: '16%', label: 'left' },
  { id: 'pinheiros', name: 'Estaciona Pinheiros', detail: '500 m • R$ 10/h', tone: 'wine', x: '71%', y: '27%', label: 'below-right' },
  { id: 'madalena', name: 'Pátio Madalena', detail: '800 m • R$ 11/h', tone: 'wine', x: '93%', y: '34%', label: 'below' },
  { id: 'centro', name: 'Centro Park', detail: '1,2 km • R$ 12/h', tone: 'wine', x: '47%', y: '66%', label: 'left' },
] as const

const extraPins = [
  { id: 'a', tone: 'yellow', x: '63%', y: '31%' },
  { id: 'b', tone: 'wine', x: '84%', y: '14%' },
  { id: 'c', tone: 'yellow', x: '89%', y: '14%' },
  { id: 'd', tone: 'wine', x: '42%', y: '45%' },
] as const

function Pin({ tone }: { tone: string }) {
  return (
    <span className={`final-map-pin final-map-pin-${tone}`}>
      <img src={tone === 'yellow' ? symbolNavy : symbolWhite} alt="" />
    </span>
  )
}

export function FinalMap() {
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
    <section id="mapa" ref={sectionRef} className={isVisible ? 'final-map is-visible' : 'final-map'} aria-labelledby="final-map-title">
      <div className="final-map-content">
        <div className="final-map-text">
          <h2 className="final-map-title" id="final-map-title">
            Sua próxima vaga
            <span>já está esperando.</span>
          </h2>
          <a className="final-map-button" href="#reserve">
            Reservar agora
          </a>
        </div>

        <div className="final-map-area" aria-hidden="true">
          {extraPins.map((pin) => (
            <span
              className="final-map-spot"
              key={pin.id}
              style={{ left: pin.x, top: pin.y }}
            >
              <Pin tone={pin.tone} />
            </span>
          ))}
          {spots.map((spot) => (
            <span
              className="final-map-spot"
              key={spot.id}
              style={{ left: spot.x, top: spot.y }}
            >
              <Pin tone={spot.tone} />
              <span className={`final-map-label final-map-label-${spot.label}`}>
                <strong>{spot.name}</strong>
                <small>{spot.detail}</small>
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
