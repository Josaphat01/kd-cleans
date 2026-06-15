import { Link } from 'react-scroll'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWandMagicSparkles, faHouse, faBuilding, faStar, faLocationDot } from '@fortawesome/free-solid-svg-icons'

export default function Hero() {
  return (
    <section id="hero" className="hero">

      {/* FOND DÉCORATIF */}
      <div className="hero__bg">
        <div className="hero__circle hero__circle--1"></div>
        <div className="hero__circle hero__circle--2"></div>
        <div className="hero__circle hero__circle--3"></div>
      </div>

      <div className="container hero__inner">

        {/* CONTENU GAUCHE */}
        <div className="hero__content">
          <div className="hero__badge">
            <FontAwesomeIcon icon={faWandMagicSparkles} /> Services de nettoyage professionnels
          </div>

          <h1 className="hero__title">
            Un espace propre,<br />
            <span className="hero__title--accent">une vie plus sereine</span>
          </h1>

          <p className="hero__desc">
            KD Cleans intervient chez vous en Île-de-France et régions voisines
            pour un nettoyage impeccable, réalisé avec soin et professionnalisme.
          </p>

          <div className="hero__stats">
            <div className="hero__stat">
              <strong>100%</strong>
              <span>Satisfaction client</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <strong>5j/5</strong>
              <span>Disponibilité</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <strong>IDF</strong>
              <span>Zone d'intervention</span>
            </div>
          </div>

          <div className="hero__actions">
            <Link
              to="devis"
              smooth={true}
              duration={600}
              offset={-80}
              className="btn-primary"
            >
              Demander un devis gratuit
            </Link>
            <Link
              to="services"
              smooth={true}
              duration={600}
              offset={-80}
              className="btn-outline"
            >
              Nos services
            </Link>
          </div>
        </div>

        {/* CARTE VISUELLE DROITE */}
        <div className="hero__visual">
          <div className="hero__card">
            <div className="hero__card-icon"><FontAwesomeIcon icon={faHouse} /></div>
            <h3>Nettoyage résidentiel</h3>
            <p>Appartements, maisons, fin de bail</p>
          </div>
          <div className="hero__card">
            <div className="hero__card-icon"><FontAwesomeIcon icon={faBuilding} /></div>
            <h3>Nettoyage professionnel</h3>
            <p>Bureaux, commerces, locaux</p>
          </div>
          <div className="hero__card">
            <div className="hero__card-icon"><FontAwesomeIcon icon={faStar} /></div>
            <h3>Grand nettoyage</h3>
            <p>Remise en état, après travaux</p>
          </div>
          <div className="hero__card hero__card--highlight">
            <div className="hero__card-icon"><FontAwesomeIcon icon={faLocationDot} /></div>
            <h3>Île-de-France</h3>
            <p>& régions voisines</p>
          </div>
        </div>

      </div>

      {/* SCROLL INDICATOR */}
      <div className="hero__scroll">
        <Link to="services" smooth={true} duration={600} offset={-80}>
          <div className="hero__scroll-dot"></div>
        </Link>
      </div>

    </section>
  )
}
