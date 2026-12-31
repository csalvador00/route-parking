const trustBadges = [
  {
    id: 'verified',
    label: 'Vagas verificadas',
    iconClassName: 'trust-badge-icon trust-badge-icon-verified',
  },
  {
    id: 'instant',
    label: 'Confirmação imediata',
    iconClassName: 'trust-badge-icon trust-badge-icon-instant',
  },
  {
    id: 'secure',
    label: 'Pagamento seguro',
    iconClassName: 'trust-badge-icon trust-badge-icon-secure',
  },
] as const

export function TrustBadges() {
  return (
    <ul className="trust-badges">
      {trustBadges.map((badge) => (
        <li className="trust-badge" key={badge.id}>
          <span className={badge.iconClassName} aria-hidden="true" />
          <span className="trust-badge-label">{badge.label}</span>
        </li>
      ))}
    </ul>
  )
}
