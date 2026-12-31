const parkingPins = [
  { id: 'a', className: 'map-preview-pin map-preview-pin-parking map-preview-pin-a' },
  { id: 'b', className: 'map-preview-pin map-preview-pin-parking map-preview-pin-b' },
  { id: 'c', className: 'map-preview-pin map-preview-pin-parking map-preview-pin-c' },
  { id: 'd', className: 'map-preview-pin map-preview-pin-parking map-preview-pin-d' },
] as const

export type MapPreviewProps = {
  onZoomIn?: () => void
  onZoomOut?: () => void
}

export function MapPreview({ onZoomIn, onZoomOut }: MapPreviewProps) {
  return (
    <aside className="map-preview" aria-label="Mapa ilustrativo">
      <div className="map-preview-query">
        <span className="map-preview-query-icon" aria-hidden="true" />
        <p className="map-preview-query-text">Sua vaga está aqui</p>
      </div>

      <div className="map-preview-canvas" aria-hidden="true">
        <span className="map-preview-route" />
        <ul className="map-preview-pins">
          {parkingPins.map((pin) => (
            <li className={pin.className} key={pin.id}>
              <span className="map-preview-pin-mark" aria-hidden="true">
                P
              </span>
            </li>
          ))}
          <li className="map-preview-pin map-preview-pin-destination">
            <span className="map-preview-pin-marker" aria-hidden="true" />
          </li>
        </ul>
      </div>

      <div className="map-preview-zoom">
        <button
          className="map-preview-zoom-button map-preview-zoom-in"
          type="button"
          aria-label="Aproximar mapa"
          onClick={onZoomIn}
        >
          <span className="map-preview-zoom-icon" aria-hidden="true" />
        </button>
        <button
          className="map-preview-zoom-button map-preview-zoom-out"
          type="button"
          aria-label="Afastar mapa"
          onClick={onZoomOut}
        >
          <span className="map-preview-zoom-icon" aria-hidden="true" />
        </button>
      </div>
    </aside>
  )
}
