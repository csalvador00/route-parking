import logoWhite from '../../assets/icon/handyparking-horizontal-branco-transparente.svg'

const columns = [
  {
    id: 'navigation',
    title: 'Navegação',
    links: ['Ajuda funcional', 'Estacionamentos', 'Sobre nós', 'Para parceiros'],
  },
  {
    id: 'help',
    title: 'Ajuda',
    links: ['Central de ajuda', 'Cancelamentos', 'Fale conosco'],
  },
  {
    id: 'institutional',
    title: 'Institucional',
    links: ['Termos de uso', 'Privacidade', 'Trabalhe conosco'],
  },
] as const

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer-content">
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <img src={logoWhite} alt="HandyParking" />
            <p>Estacione sem complicação.</p>
            <div className="site-footer-social">
              <a href="#instagram" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="4" y="4" width="16" height="16" rx="4.5" />
                  <circle cx="12" cy="12" r="3.6" />
                  <circle cx="17" cy="7" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="#facebook" aria-label="Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14.5 20v-6h2.2l.4-2.6h-2.6V9.7c0-.8.3-1.3 1.4-1.3h1.3V6.1c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5v1.9H9.5V14h2.3v6h2.7Z" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="#linkedin" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.9 9.2H4.2V20h2.7V9.2ZM5.5 7.8a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4ZM10 20h2.7v-5.4c0-1.4.7-2.2 1.9-2.2 1.1 0 1.7.8 1.7 2.2V20h2.7v-5.9c0-2.8-1.5-4.2-3.7-4.2-1.5 0-2.3.8-2.8 1.5V9.2H10V20Z" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <nav className="site-footer-column" key={column.id} aria-label={column.title}>
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="site-footer-app">
            <h3>Baixe o app:</h3>
            <a className="site-footer-store" href="#app-store">
              <svg className="site-footer-store-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.05 12.54c-.03-2.89 2.36-4.27 2.47-4.34-1.35-1.97-3.44-2.24-4.18-2.27-1.78-.18-3.47 1.05-4.37 1.05-.9 0-2.29-1.02-3.77-1-1.94.03-3.72 1.13-4.72 2.86-2.01 3.49-.51 8.66 1.45 11.5.96 1.39 2.1 2.94 3.6 2.88 1.45-.06 2-.93 3.74-.93s2.24.93 3.76.9c1.55-.02 2.54-1.41 3.49-2.8 1.1-1.61 1.55-3.17 1.58-3.25-.04-.02-3.03-1.16-3.05-4.6ZM14.16 4.06c.8-.97 1.34-2.32 1.19-3.66-1.15.05-2.55.77-3.38 1.74-.74.86-1.39 2.23-1.22 3.55 1.29.1 2.6-.65 3.41-1.63Z" fill="currentColor" />
              </svg>
              <span className="site-footer-store-text">
                <small>Baixar na</small>
                <strong>App Store</strong>
              </span>
            </a>
            <a className="site-footer-store" href="#google-play">
              <svg className="site-footer-store-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3.6 2.3 13.7 12 3.6 21.7c-.37-.33-.6-.9-.6-1.7V4c0-.8.23-1.37.6-1.7Z" fill="#00d2ff" />
                <path d="M17.4 8.3 13.7 12l3.7 3.7 4.4-2.5c1.27-.72 1.27-1.9 0-2.62L17.4 8.3Z" fill="#ffe600" />
                <path d="M3.6 2.3c.4-.36 1.05-.4 1.85.05l12 6.95-3.75 2.7L3.6 2.3Z" fill="#00f076" />
                <path d="m13.7 12 3.75 2.7-12 6.95c-.8.45-1.45.41-1.85.05L13.7 12Z" fill="#ff3a44" />
              </svg>
              <span className="site-footer-store-text">
                <small>Disponível no</small>
                <strong>Google Play</strong>
              </span>
            </a>
          </div>
        </div>

        <div className="site-footer-bottom">
          © {year} HandyParking. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
