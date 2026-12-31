import { useId } from 'react'
import { useHeroSearch, type HeroSearchValues } from './useHeroSearch.ts'

export type { HeroSearchValues }

export type HeroSearchProps = {
  onSearch?: (values: HeroSearchValues) => void
}

export function HeroSearch({ onSearch }: HeroSearchProps) {
  const destinationId = useId()
  const entryId = useId()
  const exitId = useId()
  const {
    destination,
    setDestination,
    entryAt,
    setEntryAt,
    exitAt,
    setExitAt,
    handleSubmit,
  } = useHeroSearch({ onSearch })

  return (
    <search className="hero-search">
      <form className="hero-search-form" onSubmit={handleSubmit}>
        <div className="hero-search-field hero-search-field-destination">
          <svg
            className="hero-search-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z" />
            <circle cx="12" cy="10" r="2.6" />
          </svg>
          <div className="hero-search-field-body">
            <label className="hero-search-label" htmlFor={destinationId}>
              Destino
            </label>
            <input
              className="hero-search-input"
              id={destinationId}
              name="destination"
              type="text"
              placeholder="Para onde você vai?"
              autoComplete="off"
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
            />
          </div>
        </div>

        <div className="hero-search-field hero-search-field-entry">
          <svg
            className="hero-search-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
            <path d="M3.5 9.5h17M8 3v4M16 3v4" />
          </svg>
          <div className="hero-search-field-body">
            <label className="hero-search-label" htmlFor={entryId}>
              Entrada
            </label>
            <input
              className="hero-search-input"
              id={entryId}
              name="entryAt"
              type="text"
              placeholder="Ex: Hoje, 14:00"
              autoComplete="off"
              value={entryAt}
              onChange={(event) => setEntryAt(event.target.value)}
            />
          </div>
        </div>

        <div className="hero-search-field hero-search-field-exit">
          <svg
            className="hero-search-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
            <path d="M3.5 9.5h17M8 3v4M16 3v4" />
          </svg>
          <div className="hero-search-field-body">
            <label className="hero-search-label" htmlFor={exitId}>
              Saída
            </label>
            <input
              className="hero-search-input"
              id={exitId}
              name="exitAt"
              type="text"
              placeholder="Ex: Hoje, 18:00"
              autoComplete="off"
              value={exitAt}
              onChange={(event) => setExitAt(event.target.value)}
            />
          </div>
        </div>

        <button className="hero-search-submit" type="submit">
          <span className="hero-search-submit-label">Buscar vaga</span>
          <span className="hero-search-submit-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </form>
    </search>
  )
}
