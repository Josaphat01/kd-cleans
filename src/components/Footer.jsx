import { Link } from 'react-scroll'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot, faPhone, faEnvelope, faClock, faClipboardList } from '@fortawesome/free-solid-svg-icons'

const navLinks = [
  { label: 'Accueil', to: 'hero' },
  { label: 'Services', to: 'services' },
  { label: 'Avant / Après', to: 'avant-apres' },
  { label: 'Notre équipe', to: 'equipe' },
  { label: 'Avis clients', to: 'avis' },
  { label: 'FAQ', to: 'faq' },
  { label: 'Devis gratuit', to: 'devis' },
]

const services = [
  'Nettoyage résidentiel',
  'Nettoyage professionnel',
  'Fin de bail',
  'Après travaux',
  'Nettoyage canapés & tapis',
  'Entretien régulier',
]

export default function Footer() {
  const annee = new Date().getFullYear()

  return (
    <footer className="footer">

      {/* BANDEAU CTA */}
      <div className="footer__cta">
        <div className="container footer__cta-inner">
          <div>
            <h3>Prêt à profiter d'un espace impeccable ?</h3>
            <p>Demandez votre devis gratuit dès aujourd'hui — réponse sous 24h.</p>
          </div>
          <Link
            to="devis"
            smooth={true}
            duration={600}
            offset={-80}
            className="btn-primary footer__cta-btn"
          >
            Devis gratuit
          </Link>
        </div>
      </div>

      {/* CONTENU PRINCIPAL */}
      <div className="footer__main">
        <div className="container footer__grid">

          {/* COLONNE 1 — BRAND */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="logo-kb">KD</span>
              <span className="logo-cleans"> Cleans</span>
              <span className="logo-dot">.</span>
            </div>
            <p className="footer__tagline">
              Un espace propre, une vie plus sereine. Votre partenaire nettoyage en Île-de-France.
            </p>
            <div className="footer__coords">
              <div className="footer__coord">
                <FontAwesomeIcon icon={faLocationDot} />
                <span>10 rue Henri Spysschaert, Conflans-Sainte-Honorine</span>
              </div>
              <a href="tel:0613853326" className="footer__coord footer__coord--link">
                <FontAwesomeIcon icon={faPhone} />
                <span>06 13 85 33 26</span>
              </a>
              <a href="mailto:kdcleanspro@gmail.com" className="footer__coord footer__coord--link">
                <FontAwesomeIcon icon={faEnvelope} />
                <span>kdcleanspro@gmail.com</span>
              </a>
              <div className="footer__coord">
                <FontAwesomeIcon icon={faClock} />
                <span>Lundi — Vendredi</span>
              </div>
              <div className="footer__coord">
                <FontAwesomeIcon icon={faClipboardList} />
                <span>SIRET : 101 909 232 000 15</span>
              </div>
            </div>
          </div>

          {/* COLONNE 2 — NAVIGATION */}
          <div className="footer__col">
            <h4>Navigation</h4>
            <ul>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={600}
                    offset={-80}
                    className="footer__link"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLONNE 3 — SERVICES */}
          <div className="footer__col">
            <h4>Nos services</h4>
            <ul>
              {services.map((s, i) => (
                <li key={i}>
                  <Link
                    to="services"
                    smooth={true}
                    duration={600}
                    offset={-80}
                    className="footer__link"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLONNE 4 — ZONE */}
          <div className="footer__col">
            <h4>Zone d'intervention</h4>
            <ul className="footer__zone">
              {[
                'Paris',
                'Seine-et-Marne',
                'Yvelines',
                'Essonne',
                'Hauts-de-Seine',
                'Seine-Saint-Denis',
                'Val-de-Marne',
                "Val-d'Oise",
                'Régions voisines',
              ].map((z, i) => (
                <li key={i}>
                  <span className="footer__zone-dot"></span>
                  {z}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* BAS DE PAGE */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {annee} KD Cleans. Tous droits réservés.</p>
          <p>Coder par J.Songo en Île-de-France</p>
        </div>
      </div>

    </footer>
  )
}