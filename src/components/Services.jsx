import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faBuilding, faBroom, faHammer, faCouch, faLeaf, faCheck } from '@fortawesome/free-solid-svg-icons'

const services = [
  {
    icon: faHouse,
    title: 'Nettoyage résidentiel',
    desc: 'Appartements, maisons, villas — un nettoyage complet et soigné pour votre intérieur.',
    items: ['Nettoyage complet', 'Dépoussiérage', 'Sols & surfaces', 'Cuisine & salle de bain'],
  },
  {
    icon: faBuilding,
    title: 'Nettoyage professionnel',
    desc: 'Bureaux, commerces, locaux professionnels — un environnement de travail sain et impeccable.',
    items: ['Bureaux & open spaces', 'Sanitaires', 'Salles de réunion', 'Espaces communs'],
  },
  {
    icon: faBroom,
    title: 'Fin de bail',
    desc: 'Récupérez votre dépôt de garantie grâce à un nettoyage complet avant votre départ.',
    items: ['Nettoyage intégral', 'Cuisine en profondeur', 'Vitres & miroirs', 'Placards & recoins'],
  },
  {
    icon: faHammer,
    title: 'Après travaux',
    desc: 'Remise en état après chantier : poussière, gravats, résidus — tout disparaît.',
    items: ['Enlèvement poussière', 'Nettoyage sols', 'Vitres & huisseries', 'Remise en état complète'],
  },
  {
    icon: faCouch,
    title: 'Nettoyage canapés & tapis',
    desc: 'Vos textiles retrouvent fraîcheur et éclat grâce à nos techniques adaptées.',
    items: ['Canapés & fauteuils', 'Tapis & moquettes', 'Matelas', 'Traitement anti-acariens'],
  },
  {
    icon: faLeaf,
    title: 'Entretien régulier',
    desc: 'Un suivi hebdomadaire ou mensuel pour garder votre espace toujours impeccable.',
    items: ['Planning personnalisé', 'Même intervenante', 'Produits fournis', 'Flexibilité horaire'],
  },
]

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">

        <div className="section-title">
          <span>Nos prestations</span>
          <h2>Des services adaptés<br />à chaque besoin</h2>
          <p>Que ce soit chez vous ou en entreprise, KD Cleans s'adapte à vos exigences avec professionnalisme.</p>
        </div>

        <div className="services__grid">
          {services.map((service, index) => (
            <div className="services__card" key={index}>
              <div className="services__icon">
                <FontAwesomeIcon icon={service.icon} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <ul className="services__list">
                {service.items.map((item, i) => (
                  <li key={i}>
                    <span className="services__check">
                      <FontAwesomeIcon icon={faCheck} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* BANDEAU BAS */}
        <div className="services__banner">
          <div className="services__banner-text">
            <h3>Vous ne trouvez pas ce que vous cherchez ?</h3>
            <p>Contactez-nous, nous étudions toute demande sur mesure.</p>
          </div>
          <a href="mailto:kdcleanspro@gmail.com" className="btn-primary">
            Nous contacter
          </a>
        </div>

      </div>
    </section>
  )
}
