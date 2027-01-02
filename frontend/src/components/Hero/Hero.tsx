import { useId, useState } from 'react'
import { HeroSearch } from '../HeroSearch/index.ts'
import type { HeroSearchValues } from '../HeroSearch/index.ts'
import { MapPreview } from '../MapPreview/index.ts'
import { TrustBadges } from '../TrustBadges/index.ts'
import heroVideo from '../../assets/images/hero-parking.mp4'

export type HeroProps = {
  imageSrc?: string
  imageAlt?: string
  onSearch?: (values: HeroSearchValues) => void
  onZoomIn?: () => void
  onZoomOut?: () => void
}

export function Hero({
  imageSrc,
  imageAlt = '',
  onSearch,
  onZoomIn,
  onZoomOut,
}: HeroProps) {
  const titleId = useId()
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const mediaClassName = imageSrc ? 'hero-media' : 'hero-media hero-media-empty'

  return (
    <section id="inicio" className={isSearchFocused ? 'hero is-search-focused' : 'hero'} aria-labelledby={titleId}>
      <div className={mediaClassName}>
        <video className="hero-image hero-video" src={heroVideo} poster={imageSrc} autoPlay muted loop playsInline aria-hidden="true" />
      </div>

      <div className="hero-content">
        <div className="hero-layout">
          <div className="hero-copy">
            <h1 className="hero-title" id={titleId}>
              <span className="hero-title-lead">Seu destino.</span>
              <span className="hero-title-accent">Sua vaga.</span>
            </h1>
            <p className="hero-subtitle">
              Encontre, reserve e entre com QR Code
            </p>
          </div>

          <MapPreview onZoomIn={onZoomIn} onZoomOut={onZoomOut} />
        </div>

        <div onFocus={() => setIsSearchFocused(true)} onBlur={() => setIsSearchFocused(false)}>
          <HeroSearch onSearch={onSearch} />
        </div>
        <TrustBadges />
      </div>
    </section>
  )
}
