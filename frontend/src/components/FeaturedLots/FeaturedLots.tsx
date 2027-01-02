import { useEffect, useRef, useState } from 'react'
import heroImage from '../../assets/images/hero-parking.jpg'
import garageImage from '../../assets/images/bg-02.png'
import mapImage from '../../assets/images/map-background.webp'

const lots = [
  {
    id: 'paulista',
    name: 'Garagem Paulista',
    address: 'Av. Paulista, 1000 — São Paulo',
    distance: '350 m do destino',
    rating: '4,9',
    price: 'R$ 18',
    image: heroImage,
    tag: 'Coberto',
  },
  {
    id: 'centro',
    name: 'Estacionamento Centro',
    address: 'Rua Direita, 250 — São Paulo',
    distance: '500 m do destino',
    rating: '4,8',
    price: 'R$ 14',
    image: garageImage,
    tag: '24 horas',
  },
  {
    id: 'jardins',
    name: 'Park Jardins',
    address: 'Al. Lorena, 800 — São Paulo',
    distance: '700 m do destino',
    rating: '4,9',
    price: 'R$ 22',
    image: mapImage,
    tag: 'Vaga garantida',
  },
  {
    id: 'pinheiros',
    name: 'Garagem Pinheiros',
    address: 'Rua dos Pinheiros, 450 — São Paulo',
    distance: '900 m do destino',
    rating: '4,7',
    price: 'R$ 16',
    image: garageImage,
    tag: 'Coberto',
  },
] as const

export function FeaturedLots() {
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
    <section id="destaques" ref={sectionRef} className={isVisible ? 'featured-lots is-visible' : 'featured-lots'} aria-labelledby="featured-lots-title">
      <div className="featured-lots-content">
        <div className="featured-lots-header">
          <div>
            <p className="featured-lots-kicker">Perto de você:</p>
            <h2 className="featured-lots-title" id="featured-lots-title">
              Estacionamentos em <span>destaque.</span>
            </h2>
          </div>
          <a className="featured-lots-link" href="#parking-lots">
            Ver todos →
          </a>
        </div>

        <div className="featured-lots-grid">
          {lots.map((lot) => (
            <article className="featured-lot-card" key={lot.id}>
              <div className="featured-lot-media">
                <img src={lot.image} alt="" />
                <span className="featured-lot-tag">{lot.tag}</span>
              </div>
              <div className="featured-lot-body">
                <div className="featured-lot-heading">
                  <h3>{lot.name}</h3>
                  <span className="featured-lot-rating">★ {lot.rating}</span>
                </div>
                <p className="featured-lot-address">{lot.address}</p>
                <p className="featured-lot-distance">{lot.distance}</p>
                <div className="featured-lot-footer">
                  <p className="featured-lot-price">
                    <strong>{lot.price}</strong> <span>/ hora</span>
                  </p>
                  <button className="featured-lot-button" type="button">
                    Reservar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
