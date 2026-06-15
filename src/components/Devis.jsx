import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faHouse, faHouseChimney, faBuilding, faKey, faHammer, faCouch, faLeaf,
  faBroom, faUser, faCheck, faPhone, faEnvelope, faLocationDot,
  faStore, faBox, faClipboardList
} from '@fortawesome/free-solid-svg-icons'

const EMAILJS_SERVICE_ID = 'service_sv3nmwq'
const EMAILJS_TEMPLATE_ID = 'template_bcxyl5i'
const EMAILJS_PUBLIC_KEY = 'kJUk30CONnk6CW_9B'

const services = [
  { label: 'Nettoyage résidentiel', icon: faHouse, desc: 'Appartements, maisons, villas' },
  { label: 'Nettoyage professionnel', icon: faBuilding, desc: 'Bureaux, commerces, locaux' },
  { label: 'Fin de bail', icon: faKey, desc: 'Récupérez votre dépôt de garantie' },
  { label: 'Après travaux', icon: faHammer, desc: 'Remise en état après chantier' },
  { label: 'Canapés & tapis', icon: faCouch, desc: 'Nettoyage textiles & moquettes' },
  { label: 'Entretien régulier', icon: faLeaf, desc: 'Hebdomadaire ou mensuel' },
]

const etapes = [
  { numero: 1, titre: 'Service', icone: faBroom },
  { numero: 2, titre: 'Logement', icone: faHouse },
  { numero: 3, titre: 'Coordonnées', icone: faUser },
  { numero: 4, titre: 'Confirmation', icone: faCheck },
]

const logementIcon = (t) => {
  if (t === 'Appartement') return faHouse
  if (t === 'Maison') return faHouseChimney
  if (t === 'Bureau') return faBuilding
  if (t === 'Commerce') return faStore
  return faBox
}

const illustrations = {
  1: (
    <svg viewBox="0 0 300 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="150" cy="110" r="90" fill="#e8f4f8" />
      <rect x="80" y="70" width="140" height="100" rx="16" fill="#2eb8b8" opacity="0.15" />
      <rect x="95" y="85" width="110" height="70" rx="10" fill="white" />
      <rect x="108" y="98" width="84" height="8" rx="4" fill="#2eb8b8" opacity="0.5" />
      <rect x="108" y="112" width="60" height="8" rx="4" fill="#1a3c5e" opacity="0.3" />
      <rect x="108" y="126" width="72" height="8" rx="4" fill="#2eb8b8" opacity="0.3" />
      <circle cx="210" cy="75" r="28" fill="#2eb8b8" />
      <text x="210" y="82" textAnchor="middle" fontSize="22" fill="white">🧹</text>
      <circle cx="90" cy="155" r="18" fill="#f0c040" opacity="0.8" />
      <text x="90" y="162" textAnchor="middle" fontSize="14" fill="white">✨</text>
    </svg>
  ),
  2: (
    <svg viewBox="0 0 300 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="150" cy="110" r="90" fill="#e8f4f8" />
      <rect x="75" y="90" width="150" height="90" rx="4" fill="#1a3c5e" opacity="0.15" />
      <polygon points="65,95 150,50 235,95" fill="#2eb8b8" opacity="0.6" />
      <rect x="95" y="110" width="40" height="70" rx="4" fill="white" opacity="0.9" />
      <rect x="165" y="125" width="45" height="55" rx="4" fill="white" opacity="0.7" />
      <rect x="103" y="120" width="10" height="10" rx="2" fill="#2eb8b8" opacity="0.6" />
      <rect x="120" y="120" width="10" height="10" rx="2" fill="#2eb8b8" opacity="0.6" />
      <rect x="103" y="137" width="10" height="10" rx="2" fill="#2eb8b8" opacity="0.4" />
      <rect x="120" y="137" width="10" height="10" rx="2" fill="#2eb8b8" opacity="0.4" />
      <circle cx="215" cy="80" r="22" fill="#f0c040" opacity="0.85" />
      <text x="215" y="87" textAnchor="middle" fontSize="18" fill="white">📐</text>
    </svg>
  ),
  3: (
    <svg viewBox="0 0 300 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="150" cy="110" r="90" fill="#e8f4f8" />
      <circle cx="150" cy="88" r="32" fill="#2eb8b8" opacity="0.2" />
      <circle cx="150" cy="82" r="20" fill="#2eb8b8" opacity="0.5" />
      <text x="150" y="90" textAnchor="middle" fontSize="22" fill="white">👤</text>
      <rect x="90" y="125" width="120" height="50" rx="12" fill="white" opacity="0.9" />
      <rect x="102" y="135" width="96" height="7" rx="3" fill="#2eb8b8" opacity="0.4" />
      <rect x="102" y="148" width="70" height="7" rx="3" fill="#1a3c5e" opacity="0.25" />
      <rect x="102" y="161" width="82" height="7" rx="3" fill="#2eb8b8" opacity="0.25" />
      <circle cx="220" cy="72" r="20" fill="#f0c040" opacity="0.85" />
      <text x="220" y="79" textAnchor="middle" fontSize="16" fill="white">📋</text>
    </svg>
  ),
  4: (
    <svg viewBox="0 0 300 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="150" cy="110" r="90" fill="#e8f4f8" />
      <circle cx="150" cy="105" r="55" fill="#2eb8b8" opacity="0.15" />
      <circle cx="150" cy="105" r="40" fill="#2eb8b8" opacity="0.25" />
      <circle cx="150" cy="105" r="28" fill="#2eb8b8" />
      <text x="150" y="114" textAnchor="middle" fontSize="26" fill="white">✓</text>
      <circle cx="90" cy="165" r="14" fill="#f0c040" opacity="0.8" />
      <text x="90" y="171" textAnchor="middle" fontSize="12" fill="white">★</text>
      <circle cx="215" cy="60" r="14" fill="#1a3c5e" opacity="0.5" />
      <text x="215" y="66" textAnchor="middle" fontSize="12" fill="white">★</text>
      <circle cx="55" cy="95" r="10" fill="#2eb8b8" opacity="0.4" />
      <circle cx="245" cy="145" r="10" fill="#2eb8b8" opacity="0.4" />
    </svg>
  ),
}

export default function Devis() {
  const [modale, setModale] = useState(false)
  const [etape, setEtape] = useState(1)
  const [statut, setStatut] = useState(null)
  const [form, setForm] = useState({
    service: '',
    surface: '',
    pieces: '',
    type_logement: '',
    nom: '',
    email: '',
    telephone: '',
    date: '',
    message: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const suivant = () => setEtape((e) => Math.min(e + 1, 4))
  const precedent = () => setEtape((e) => Math.max(e - 1, 1))

  const fermer = () => {
    setModale(false)
    setEtape(1)
    setStatut(null)
    setForm({
      service: '', surface: '', pieces: '',
      type_logement: '', nom: '', email: '',
      telephone: '', date: '', message: '',
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatut('loading')
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          nom: form.nom,
          email: form.email,
          telephone: form.telephone,
          service: form.service,
          surface: form.surface,
          pieces: form.pieces,
          type_logement: form.type_logement,
          date: form.date,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      )
      setStatut('success')
      setEtape(4)
    } catch (err) {
      console.error(err)
      setStatut('error')
    }
  }

  const etapeValide = () => {
    if (etape === 1) return form.service !== ''
    if (etape === 2) return form.type_logement !== '' && form.surface !== ''
    if (etape === 3) return form.nom !== '' && form.email !== '' && form.telephone !== ''
    return true
  }

  return (
    <section id="devis" className="devis">
      <div className="container">

        <div className="section-title">
          <span>Devis gratuit</span>
          <h2>Un devis en quelques minutes</h2>
          <p>Répondez à quelques questions et recevez votre devis personnalisé sous 24h.</p>
        </div>

        {/* CARTE D'APPEL */}
        <div className="devis__appel">
          <div className="devis__appel-left">
            <div className="devis__appel-icon"><FontAwesomeIcon icon={faClipboardList} /></div>
            <div>
              <h3>Obtenez votre devis gratuit</h3>
              <p>Simple, rapide, sans engagement — réponse garantie sous 24h.</p>
            </div>
          </div>
          <button className="btn-primary" onClick={() => setModale(true)}>
            Demander un devis
          </button>
        </div>

        {/* COORDONNÉES */}
        <div className="devis__coords-grid">
          <a href="tel:0613853326" className="devis__coord-card">
            <FontAwesomeIcon icon={faPhone} />
            <div>
              <strong>06 13 85 33 26</strong>
              <span>Lundi — Vendredi</span>
            </div>
          </a>
          <a href="mailto:kdcleanspro@gmail.com" className="devis__coord-card">
            <FontAwesomeIcon icon={faEnvelope} />
            <div>
              <strong>kdcleanspro@gmail.com</strong>
              <span>Réponse sous 24h</span>
            </div>
          </a>
          <div className="devis__coord-card">
            <FontAwesomeIcon icon={faLocationDot} />
            <div>
              <strong>Conflans-Sainte-Honorine</strong>
              <span>Île-de-France & régions voisines</span>
            </div>
          </div>
        </div>

      </div>

      {/* MODALE MULTI-ÉTAPES */}
      {modale && (
        <div className="devis__overlay" onClick={fermer}>
          <div className="devis__modal" onClick={(e) => e.stopPropagation()}>

            {/* HEADER */}
            <div className="devis__modal-header">
              <div className="devis__modal-logo">
                <span className="logo-kb">KD</span>
                <span className="logo-cleans"> Cleans</span>
                <span className="logo-dot">.</span>
              </div>
              <button className="modal__close" onClick={fermer}>✕</button>
            </div>

            {/* ÉTAPES INDICATEUR */}
            {statut !== 'success' && (
              <div className="devis__steps">
                {etapes.map((e) => (
                  <div
                    key={e.numero}
                    className={`devis__step ${etape === e.numero ? 'devis__step--active' : ''} ${etape > e.numero ? 'devis__step--done' : ''}`}
                  >
                    <div className="devis__step-circle">
                      <FontAwesomeIcon icon={etape > e.numero ? faCheck : e.icone} />
                    </div>
                    <span>{e.titre}</span>
                  </div>
                ))}
              </div>
            )}

            {/* CONTENU */}
            <div className="devis__modal-body">

              {/* ILLUSTRATION */}
              <div className="devis__illustration">
                {illustrations[statut === 'success' ? 4 : etape]}
                <p className="devis__illustration-caption">
                  {statut === 'success'
                    ? 'Votre demande a été envoyée !'
                    : etape === 1 ? 'Quel service souhaitez-vous ?'
                    : etape === 2 ? 'Parlez-nous de votre logement'
                    : etape === 3 ? 'Vos coordonnées'
                    : 'Récapitulatif'}
                </p>
              </div>

              {/* FORMULAIRE PAR ÉTAPE */}
              <div className="devis__modal-form">

                {/* ÉTAPE 1 — SERVICE */}
                {etape === 1 && (
                  <div className="devis__etape">
                    <h3>Quel service vous intéresse ?</h3>
                    <div className="devis__services-grid">
                      {services.map((s, i) => (
                        <button
                          key={i}
                          type="button"
                          className={`devis__service-card ${form.service === s.label ? 'devis__service-card--active' : ''}`}
                          onClick={() => setForm({ ...form, service: s.label })}
                        >
                          <span className="devis__service-icon"><FontAwesomeIcon icon={s.icon} /></span>
                          <strong>{s.label}</strong>
                          <span>{s.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* ÉTAPE 2 — LOGEMENT */}
                {etape === 2 && (
                  <div className="devis__etape">
                    <h3>Votre logement</h3>

                    <div className="devis__field">
                      <label>Type de logement *</label>
                      <div className="devis__type-grid">
                        {['Appartement', 'Maison', 'Bureau', 'Commerce', 'Autre'].map((t) => (
                          <button
                            key={t}
                            type="button"
                            className={`devis__type-btn ${form.type_logement === t ? 'devis__type-btn--active' : ''}`}
                            onClick={() => setForm({ ...form, type_logement: t })}
                          >
                            <FontAwesomeIcon icon={logementIcon(t)} /> {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="devis__row">
                      <div className="devis__field">
                        <label>Surface approximative *</label>
                        <select name="surface" value={form.surface} onChange={handleChange} required>
                          <option value="">Choisir...</option>
                          <option value="Moins de 30m²">Moins de 30m²</option>
                          <option value="30 à 50m²">30 à 50m²</option>
                          <option value="50 à 80m²">50 à 80m²</option>
                          <option value="80 à 120m²">80 à 120m²</option>
                          <option value="Plus de 120m²">Plus de 120m²</option>
                        </select>
                      </div>
                      <div className="devis__field">
                        <label>Nombre de pièces</label>
                        <select name="pieces" value={form.pieces} onChange={handleChange}>
                          <option value="">Choisir...</option>
                          <option value="Studio">Studio</option>
                          <option value="2 pièces">2 pièces</option>
                          <option value="3 pièces">3 pièces</option>
                          <option value="4 pièces">4 pièces</option>
                          <option value="5 pièces et plus">5 pièces et plus</option>
                        </select>
                      </div>
                    </div>

                    <div className="devis__field">
                      <label>Date souhaitée</label>
                      <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                      />
                    </div>

                  </div>
                )}

                {/* ÉTAPE 3 — COORDONNÉES */}
                {etape === 3 && (
                  <div className="devis__etape">
                    <h3>Vos coordonnées</h3>

                    <div className="devis__field">
                      <label>Nom complet *</label>
                      <input
                        type="text"
                        name="nom"
                        value={form.nom}
                        onChange={handleChange}
                        placeholder="Marie Dupont"
                        required
                      />
                    </div>

                    <div className="devis__row">
                      <div className="devis__field">
                        <label>Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="marie@exemple.fr"
                          required
                        />
                      </div>
                      <div className="devis__field">
                        <label>Téléphone *</label>
                        <input
                          type="tel"
                          name="telephone"
                          value={form.telephone}
                          onChange={handleChange}
                          placeholder="06 XX XX XX XX"
                          required
                        />
                      </div>
                    </div>

                    <div className="devis__field">
                      <label>Message / Précisions</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Décrivez votre besoin, particularités..."
                        rows={3}
                      />
                    </div>

                    {statut === 'error' && (
                      <div className="devis__error">
                        Une erreur est survenue. Veuillez réessayer.
                      </div>
                    )}

                  </div>
                )}

                {/* SUCCÈS */}
                {statut === 'success' && (
                  <div className="devis__success">
                    <h3>Demande envoyée !</h3>
                    <p>Merci <strong>{form.nom}</strong> ! Nous avons bien reçu votre demande et vous recontacterons sous 24h au <strong>{form.telephone}</strong>.</p>
                    <div className="devis__recap">
                      <div className="devis__recap-item">
                        <span>Service</span>
                        <strong>{form.service}</strong>
                      </div>
                      <div className="devis__recap-item">
                        <span>Logement</span>
                        <strong>{form.type_logement} — {form.surface}</strong>
                      </div>
                      <div className="devis__recap-item">
                        <span>Contact</span>
                        <strong>{form.email}</strong>
                      </div>
                    </div>
                    <button className="btn-primary" onClick={fermer}>
                      Fermer
                    </button>
                  </div>
                )}

              </div>
            </div>

            {/* NAVIGATION */}
            {statut !== 'success' && (
              <div className="devis__modal-nav">
                {etape > 1 && (
                  <button className="btn-outline" onClick={precedent}>
                    ← Précédent
                  </button>
                )}
                {etape === 1 && <div></div>}

                {etape < 3 && (
                  <button
                    className="btn-primary"
                    onClick={suivant}
                    disabled={!etapeValide()}
                  >
                    Suivant →
                  </button>
                )}

                {etape === 3 && (
                  <button
                    className="btn-primary"
                    onClick={handleSubmit}
                    disabled={!etapeValide() || statut === 'loading'}
                  >
                    {statut === 'loading' ? 'Envoi...' : 'Envoyer ma demande'}
                  </button>
                )}
              </div>
            )}

          </div>
        </div>
      )}

    </section>
  )
}