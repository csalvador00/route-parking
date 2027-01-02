import { useEffect, useState } from 'react'
import defaultLogoSrc from '../../assets/icon/handyparking-horizontal-transparente.svg'

export type SiteHeaderNavItem = {
  id: string
  label: string
  href?: string
}

export type SiteHeaderProps = {
  logoSrc?: string
  navItems?: readonly SiteHeaderNavItem[]
  onNavigate?: (itemId: string) => void
  onReserve?: () => void
}

const defaultNavItems: readonly SiteHeaderNavItem[] = [
  { id: 'how-it-works', label: 'Como funciona' },
  { id: 'parking-lots', label: 'Estacionamentos' },
  { id: 'about', label: 'Sobre nós' },
  { id: 'partners', label: 'Para parceiros' },
]

export function SiteHeader({
  logoSrc = defaultLogoSrc,
  navItems = defaultNavItems,
  onNavigate,
  onReserve,
}: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="site-header-brand">
        <img className="site-header-logo" src={logoSrc} alt="HandyParking" />
      </div>

      <nav className="site-header-nav" aria-label="Principal">
        <ul className="site-header-menu">
          {navItems.map((item) => (
            <li className="site-header-menu-item" key={item.id}>
              {item.href ? (
                <a
                  className="site-header-link"
                  href={item.href}
                  onClick={() => onNavigate?.(item.id)}
                >
                  {item.label}
                </a>
              ) : (
                <button
                  className="site-header-link"
                  type="button"
                  onClick={() => onNavigate?.(item.id)}
                >
                  {item.label}
                </button>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <button
        className="site-header-reserve"
        type="button"
        onClick={onReserve}
      >
        <span className="site-header-reserve-label">Reservar vaga</span>
        <span className="site-header-reserve-arrow" aria-hidden="true">
          →
        </span>
      </button>
    </header>
  )
}
