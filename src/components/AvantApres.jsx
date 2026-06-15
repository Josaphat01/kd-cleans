import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFire, faCouch, faUtensils, faWrench } from '@fortawesome/free-solid-svg-icons'

const transformations = [
  {
    icon: faFire,
    title: 'Sinistre / Incendie',
    desc: 'Décontamination complète après incendie — suies, odeurs, dommages',
    avantSrc: '/avant-apres/avant-sinistre.jpg',
    avantLabel: 'Après sinistre',
    apresSrc: '/avant-apres/apres-sinistre.jpg',
    apresLabel: 'Après intervention KD Cleans',
  },
  {
    icon: faCouch,
    title: 'Débarras / Chambre',
    desc: 'Débarras complet, désinfection et nettoyage en profondeur',
    avantSrc: '/avant-apres/avant-chambre.jpg',
    avantLabel: 'Avant nettoyage',
    apresSrc: '/avant-apres/apres-chambre.jpg',
    apresLabel: 'Après intervention KD Cleans',
  },
  {
    icon: faUtensils,
    title: 'Cuisine',
    desc: 'Dégraissage complet, plans de travail, électroménager',
    avantSrc: '/avant-apres/avant-cuisine.jpg',
    avantLabel: 'Avant nettoyage',
    apresSrc: '/avant-apres/apres-cuisine.jpg',
    apresLabel: 'Après intervention KD Cleans',
  },
  {
    icon: faWrench,
    title: 'Remise en état',
    desc: 'Remise en état complète après sinistre — couloirs, pièces de vie',
    avantSrc: '/avant-apres/avant-remise.jpg',
    avantLabel: 'Avant remise en état',
    apresSrc: '/avant-apres/apres-remise.jpg',
    apresLabel: 'Après intervention KD Cleans',
  },
]

export default function AvantApres() {
  const [active, setActive] = useState(0)
  const [sliderPos, setSliderPos] = useState(50)
  const [dragging, setDragging] = useState(false)

  const handleMouseMove = (e) => {
    if (!dragging) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width))
    setSliderPos((x / rect.width) * 100)
  }

  const handleTouchMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width))
    setSliderPos((x / rect.width) * 100)
  }

  const current = transformations[active]

  return (
    <section id="avant-apres" className="avantapres">
      <div className="container">

        <div className="section-title">
          <span>Résultats</span>
          <h2>Avant / Après</h2>
          <p>Glissez le curseur pour découvrir la transformation réalisée par KD Cleans.</p>
        </div>

        {/* ONGLETS */}
        <div className="avantapres__tabs">
          {transformations.map((t, i) => (
            <button
              key={i}
              className={`avantapres__tab ${active === i ? 'avantapres__tab--active' : ''}`}
              onClick={() => { setActive(i); setSliderPos(50) }}
            >
              <FontAwesomeIcon icon={t.icon} />
              {t.title}
            </button>
          ))}
        </div>

        {/* SLIDER COMPARATIF */}
        <div
          className="avantapres__slider"
          onMouseMove={handleMouseMove}
          onMouseDown={() => setDragging(true)}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
          onTouchMove={handleTouchMove}
          onTouchStart={() => setDragging(true)}
          onTouchEnd={() => setDragging(false)}
          style={{ cursor: dragging ? 'grabbing' : 'grab' }}
        >
          {/* AVANT */}
          <div className="avantapres__side avantapres__side--avant">
            <img
              src={current.avantSrc}
              alt={current.avantLabel}
              className="avantapres__photo"
              draggable={false}
            />
            <div className="avantapres__label avantapres__label--avant">
              <span>AVANT</span>
              <p>{current.avantLabel}</p>
            </div>
          </div>

          {/* APRÈS (clip) */}
          <div
            className="avantapres__side avantapres__side--apres"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img
              src={current.apresSrc}
              alt={current.apresLabel}
              className="avantapres__photo"
              draggable={false}
            />
            <div className="avantapres__label avantapres__label--apres">
              <span>APRÈS</span>
              <p>{current.apresLabel}</p>
            </div>
          </div>

          {/* HANDLE */}
          <div
            className="avantapres__handle"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="avantapres__handle-line"></div>
            <div className="avantapres__handle-btn">
              <span>◀</span>
              <span>▶</span>
            </div>
            <div className="avantapres__handle-line"></div>
          </div>
        </div>

        {/* DESC */}
        <p className="avantapres__desc">
          <FontAwesomeIcon icon={current.icon} /> <strong>{current.title}</strong> — {current.desc}
        </p>

        {/* CTA */}
        <div className="avantapres__cta">
          <p>Vous voulez ce résultat chez vous ?</p>
          <a href="#devis" className="btn-primary">Demander un devis gratuit</a>
        </div>

      </div>
    </section>
  )
}
