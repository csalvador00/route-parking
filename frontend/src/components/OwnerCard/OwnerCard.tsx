import heroImage from '../../assets/images/hero-parking.jpg'

export function OwnerCard() {
  return (
    <section className="owner-card-section" aria-labelledby="owner-card-title">
      <div className="owner-card-content">
        <div className="owner-card">
          <div className="owner-card-text">
            <h2 className="owner-card-title" id="owner-card-title">
              Tem um estacionamento?
            </h2>
            <p className="owner-card-description">
              Cadastre seu estacionamento e receba reservas online.
            </p>
            <a className="owner-card-button" href="#partners">
              Cadastrar meu estacionamento →
            </a>
          </div>

          <div className="owner-card-media">
            <img src={heroImage} alt="" />
            <div className="owner-dashboard" aria-hidden="true">
              <div className="owner-dashboard-header">
                <span>HandyParking</span>
                <span className="owner-dashboard-bars">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <strong className="owner-dashboard-number">123</strong>
              <div className="owner-dashboard-row">
                <span>Reservas hoje</span>
                <strong>32</strong>
              </div>
              <div className="owner-dashboard-row">
                <span>Vagas ocupadas</span>
                <strong>86%</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
