import { useState } from 'react'

const avis = [
  {
    nom: 'Sophie M.',
    date: 'Mars 2024',
    note: 5,
    texte: 'Intervention rapide et très professionnelle. Mon appartement n\'a jamais été aussi propre ! Je recommande KD Cleans sans hésiter, équipe sérieuse et soignée.',
    service: 'Nettoyage résidentiel',
    initiales: 'SM',
    couleur: '#2eb8b8',
  },
  {
    nom: 'Karim B.',
    date: 'Février 2024',
    note: 5,
    texte: 'Prestation de fin de bail impeccable. J\'ai récupéré l\'intégralité de mon dépôt de garantie grâce à KD Cleans. Travail soigné, ponctuel et efficace.',
    service: 'Fin de bail',
    initiales: 'KB',
    couleur: '#1a3c5e',
  },
  {
    nom: 'Amandine L.',
    date: 'Janvier 2024',
    note: 5,
    texte: 'Super expérience ! Nos bureaux sont méconnaissables. L\'équipe est discrète, efficace et très agréable. Nous avons souscrit un contrat d\'entretien mensuel.',
    service: 'Nettoyage professionnel',
    initiales: 'AL',
    couleur: '#f0c040',
  },
]

const services = [
  'Nettoyage résidentiel',
  'Nettoyage professionnel',
  'Fin de bail',
  'Après travaux',
  'Nettoyage canapés & tapis',
  'Entretien régulier',
  'Autre',
]

function Etoiles({ note }) {
  return (
    <div className="avis__etoiles">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= note ? 'etoile--active' : 'etoile--inactive'}>
          ★
        </span>
      ))}
    </div>
  )
}

function EtoilesSelectables({ note, onChange }) {
  const [hover, setHover] = useState(0)
  return (
    <div className="modal__etoiles">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={i <= (hover || note) ? 'etoile--active' : 'etoile--inactive'}
          style={{ cursor: 'pointer', fontSize: '1.8rem' }}
          onClick={() => onChange(i)}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(0)}
        >
          ★
        </span>
      ))}
    </div>
  )
}

export default function Avis() {
  const [actif, setActif] = useState(0)
  const [modale, setModale] = useState(false)
  const [statut, setStatut] = useState(null)
  const [form, setForm] = useState({
    nom: '',
    email: '',
    service: '',
    note: 5,
    texte: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatut('loading')

    // Simule un envoi (à connecter au backend plus tard)
    setTimeout(() => {
      setStatut('success')
      setForm({ nom: '', email: '', service: '', note: 5, texte: '' })
    }, 1200)
  }

  const fermerModale = () => {
    setModale(false)
    setStatut(null)
    setForm({ nom: '', email: '', service: '', note: 5, texte: '' })
  }

  return (
    <section id="avis" className="avis">
      <div className="container">

        <div className="section-title">
          <span>Témoignages</span>
          <h2>Ce que disent<br />nos clients</h2>
          <p>La satisfaction de nos clients est notre plus belle récompense.</p>
        </div>

        {/* SCORE GLOBAL */}
        <div className="avis__score">
          <div className="avis__score-note">
            <strong>5.0</strong>
            <Etoiles note={5} />
            <span>sur 5 — {avis.length} avis</span>
          </div>
          <div className="avis__score-divider"></div>
          <div className="avis__score-bars">
            {[5, 4, 3, 2, 1].map((n) => {
              const count = avis.filter(a => a.note === n).length
              const pct = Math.round((count / avis.length) * 100)
              return (
                <div className="avis__score-bar" key={n}>
                  <span>{n}★</span>
                  <div className="avis__bar-track">
                    <div
                      className="avis__bar-fill"
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                  <span>{count}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* CARTES AVIS */}
        <div className="avis__grid">
          {avis.map((a, i) => (
            <div
              key={i}
              className={`avis__card ${actif === i ? 'avis__card--active' : ''}`}
              onClick={() => setActif(i)}
            >
              <div className="avis__card-top">
                <div className="avis__avatar" style={{ background: a.couleur }}>
                  {a.initiales}
                </div>
                <div>
                  <strong className="avis__nom">{a.nom}</strong>
                  <span className="avis__date">{a.date}</span>
                </div>
                <Etoiles note={a.note} />
              </div>
              <p className="avis__texte">"{a.texte}"</p>
              <span className="avis__service">{a.service}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="avis__cta">
          <p>Vous avez fait appel à KD Cleans ?</p>
          <button className="btn-outline" onClick={() => setModale(true)}>
            Laisser un avis
          </button>
        </div>

      </div>

      {/* MODALE */}
      {modale && (
        <div className="modal__overlay" onClick={fermerModale}>
          <div className="modal__box" onClick={(e) => e.stopPropagation()}>

            {/* HEADER */}
            <div className="modal__header">
              <h3>Laisser un avis</h3>
              <button className="modal__close" onClick={fermerModale}>✕</button>
            </div>

            {statut === 'success' ? (
              <div className="modal__success">
                <div className="modal__success-icon">🎉</div>
                <h4>Merci pour votre avis !</h4>
                <p>Votre témoignage a bien été envoyé. Nous vous remercions de votre confiance.</p>
                <button className="btn-primary" onClick={fermerModale}>
                  Fermer
                </button>
              </div>
            ) : (
              <form className="modal__form" onSubmit={handleSubmit}>

                <div className="modal__row">
                  <div className="modal__field">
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
                  <div className="modal__field">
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
                </div>

                <div className="modal__field">
                  <label>Service utilisé *</label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Choisissez un service...</option>
                    {services.map((s, i) => (
                      <option key={i} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="modal__field">
                  <label>Note *</label>
                  <EtoilesSelectables
                    note={form.note}
                    onChange={(n) => setForm({ ...form, note: n })}
                  />
                </div>

                <div className="modal__field">
                  <label>Votre avis *</label>
                  <textarea
                    name="texte"
                    value={form.texte}
                    onChange={handleChange}
                    placeholder="Partagez votre expérience avec KD Cleans..."
                    rows={4}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary modal__submit"
                  disabled={statut === 'loading'}
                >
                  {statut === 'loading' ? 'Envoi en cours...' : 'Envoyer mon avis'}
                </button>

              </form>
            )}

          </div>
        </div>
      )}

    </section>
  )
}