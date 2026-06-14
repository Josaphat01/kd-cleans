const membres = [
  {
    nom: 'Senga Sinay Lisa',
    role: 'Directrice & Fondatrice',
    desc: 'Passionnée par l\'excellence et le service client, Senga a fondé KD Cleans avec une vision claire : offrir un nettoyage professionnel, fiable et humain en Île-de-France.',
    initiales: 'SL',
    couleur: '#2eb8b8',
  },
]

export default function Equipe() {
  return (
    <section id="equipe" className="equipe">
      <div className="container">

        <div className="section-title">
          <span>Notre équipe</span>
          <h2>Des professionnels<br />à votre service</h2>
          <p>Une équipe engagée, formée et passionnée pour prendre soin de vos espaces.</p>
        </div>

        <div className="equipe__inner">

          {/* CARTE MEMBRE */}
          <div className="equipe__grid">
            {membres.map((m, i) => (
              <div className="equipe__card" key={i}>
                <div
                  className="equipe__avatar"
                  style={{ background: m.couleur }}
                >
                  {m.initiales}
                </div>
                <div className="equipe__info">
                  <h3>{m.nom}</h3>
                  <span className="equipe__role">{m.role}</span>
                  <p>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* VALEURS */}
          <div className="equipe__valeurs">
            <h3>Nos valeurs</h3>
            <div className="equipe__valeurs-grid">
              <div className="equipe__valeur">
                <span>🎯</span>
                <strong>Fiabilité</strong>
                <p>Nous respectons nos engagements, toujours à l'heure.</p>
              </div>
              <div className="equipe__valeur">
                <span>💎</span>
                <strong>Excellence</strong>
                <p>Chaque prestation est réalisée avec le plus grand soin.</p>
              </div>
              <div className="equipe__valeur">
                <span>🤝</span>
                <strong>Confiance</strong>
                <p>Discrétion et respect de votre espace et de votre vie privée.</p>
              </div>
              <div className="equipe__valeur">
                <span>🌿</span>
                <strong>Responsabilité</strong>
                <p>Produits adaptés, respectueux de votre environnement.</p>
              </div>
            </div>
          </div>

        </div>

        {/* NOTRE HISTOIRE */}
        <div className="equipe__histoire">
          <div className="equipe__histoire-badge">📖 Notre histoire</div>
          <div className="equipe__histoire-content">
            <div className="equipe__histoire-text">
              <h3>Comment KD Cleans est né</h3>
              <p>
                KD Cleans est né d'une conviction simple : tout le monde mérite un espace
                propre, sain et agréable à vivre. Fondée en Île-de-France, notre entreprise
                s'est construite sur des valeurs d'excellence, de fiabilité et de proximité.
              </p>
              <p>
                Chaque intervention est pensée pour vous offrir bien plus qu'un simple
                nettoyage — c'est une expérience de confort et de sérénité que nous vous
                apportons, avec le sourire.
              </p>
            </div>
            <div className="equipe__histoire-stats">
              <div className="equipe__histoire-stat">
                <strong>7j/7</strong>
                <span>Disponibilité</span>
              </div>
              <div className="equipe__histoire-stat">
                <strong>100%</strong>
                <span>Satisfaction</span>
              </div>
              <div className="equipe__histoire-stat">
                <strong>IDF</strong>
                <span>& régions voisines</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}