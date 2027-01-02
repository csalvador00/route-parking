import { useEffect, useState } from 'react'

const items = [
  { id: 'inicio', label: 'Início', icon: <path d="M4 11 12 4l8 7M6 9.5V20h12V9.5" /> },
  { id: 'reservar', label: 'Reservar é simples', icon: <><rect x="4" y="6" width="16" height="14" rx="2" /><path d="M4 10h16M8 4v4M16 4v4m-5.5 9 2 2 3.5-3.5" /></> },
  { id: 'chegou', label: 'Chegou?', icon: <><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.6" /></> },
  { id: 'destaques', label: 'Destaques', icon: <path d="m12 4 2.4 5 5.6.7-4.1 3.9 1.1 5.5-5-2.8-5 2.8 1.1-5.5L4 9.7 9.6 9 12 4Z" /> },
  { id: 'sobre', label: 'Sobre nós', icon: <><circle cx="9" cy="9" r="3" /><path d="M3.5 20c.6-3.2 2.7-5 5.5-5s4.9 1.8 5.5 5M16 6.5a3 3 0 0 1 0 5.6M17.8 15.4c1.6.7 2.5 2.2 2.8 4.6" /></> },
  { id: 'mapa', label: 'Mapa', icon: <><path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2V6Zm5-2v14m6-12v14" /><circle cx="12" cy="10" r="1.8" /></> },
] as const

export function SideNav() {
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('inicio')
      setVisible(window.scrollY > (hero ? hero.offsetHeight / 2 : 0))
      const center = window.innerHeight / 2
      let current = 0
      items.forEach((item, index) => {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= center) current = index
      })
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={`side-nav side-nav-on-${['inicio', 'reservar', 'chegou', 'mapa'].includes(items[active].id) ? 'dark' : 'light'}${visible ? '' : ' side-nav-hidden'}`} aria-label="Seções da página">
      {items.map((item, index) => {
        const distance = Math.abs(index - active)
        const isActive = distance === 0
        return (
          <a key={item.id} href={`#${item.id}`} className={isActive ? 'side-nav-item is-active' : 'side-nav-item'} style={{ opacity: isActive ? 1 : Math.max(0.18, 0.85 - distance * 0.22) }}>
            <span className="side-nav-icon">
              {isActive ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="side-nav-pin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff1744" /><stop offset="0.55" stopColor="#ff2e7e" /><stop offset="1" stopColor="#ff8a00" /></linearGradient></defs><path fill="url(#side-nav-pin)" stroke="none" d="M12 22s8-7.1 8-12.5a8 8 0 1 0-16 0C4 14.9 12 22 12 22Z" /><circle cx="12" cy="9.5" r="3.2" fill="#fff" stroke="none" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">{item.icon}</svg>
              )}
            </span>
            <span className="side-nav-label">{item.label}</span>
          </a>
        )
      })}
    </nav>
  )
}
