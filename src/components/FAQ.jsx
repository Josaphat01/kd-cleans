import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faComments, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons'

const faqs = [
  {
    question: 'Quelles zones géographiques couvrez-vous ?',
    reponse: 'KD Cleans intervient sur toute l\'Île-de-France (Paris, Seine-et-Marne, Yvelines, Essonne, Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne, Val-d\'Oise) ainsi que dans les régions voisines. Contactez-nous pour vérifier votre zone.',
  },
  {
    question: 'Quels sont vos horaires d\'intervention ?',
    reponse: 'Nous intervenons du lundi au vendredi, selon vos disponibilités. Nous nous adaptons à votre emploi du temps pour vous offrir un service flexible et pratique.',
  },
  {
    question: 'Fournissez-vous le matériel et les produits ?',
    reponse: 'Oui, nous apportons tout le matériel et les produits nécessaires à chaque intervention. Vous n\'avez rien à prévoir de votre côté.',
  },
  {
    question: 'Comment obtenir un devis ?',
    reponse: 'Il vous suffit de remplir le formulaire de devis sur notre site ou de nous contacter directement par téléphone au 06 13 85 33 26 ou par email à kdcleanspro@gmail.com. Nous vous répondons sous 24h.',
  },
  {
    question: 'Proposez-vous des contrats d\'entretien régulier ?',
    reponse: 'Oui ! Nous proposons des formules d\'entretien hebdomadaire, bimensuel ou mensuel. Un planning personnalisé est établi selon vos besoins, avec la même intervenante à chaque fois.',
  },
  {
    question: 'Que comprend un nettoyage de fin de bail ?',
    reponse: 'Notre prestation fin de bail comprend le nettoyage intégral de l\'appartement ou de la maison : cuisine en profondeur, salle de bain, sols, vitres, miroirs, placards, recoins — tout ce qu\'un propriétaire vérifie lors de l\'état des lieux de sortie.',
  },
  {
    question: 'Est-ce que je dois être présent lors de l\'intervention ?',
    reponse: 'Non, votre présence n\'est pas obligatoire. Nous travaillons en toute confiance et discrétion. Beaucoup de nos clients nous confient leurs clés ou un accès sécurisé.',
  },
]

export default function FAQ() {
  const [ouvert, setOuvert] = useState(null)

  const toggle = (i) => setOuvert(ouvert === i ? null : i)

  return (
    <section id="faq" className="faq">
      <div className="container">

        <div className="section-title">
          <span>FAQ</span>
          <h2>Questions fréquentes</h2>
          <p>Tout ce que vous devez savoir avant de faire appel à KD Cleans.</p>
        </div>

        <div className="faq__inner">

          {/* ACCORDÉON */}
          <div className="faq__list">
            {faqs.map((f, i) => (
              <div
                key={i}
                className={`faq__item ${ouvert === i ? 'faq__item--open' : ''}`}
              >
                <button
                  className="faq__question"
                  onClick={() => toggle(i)}
                >
                  <span>{f.question}</span>
                  <div className="faq__icon">
                    {ouvert === i ? '−' : '+'}
                  </div>
                </button>
                <div className="faq__reponse">
                  <p>{f.reponse}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ENCART CONTACT */}
          <div className="faq__contact">
            <div className="faq__contact-icon"><FontAwesomeIcon icon={faComments} /></div>
            <h3>Vous avez une autre question ?</h3>
            <p>Notre équipe est disponible pour répondre à toutes vos questions par téléphone ou email.</p>
            <div className="faq__contact-links">
              <a href="tel:0613853326" className="faq__contact-link">
                <FontAwesomeIcon icon={faPhone} />
                <div>
                  <strong>06 13 85 33 26</strong>
                  <span>Lun — Ven</span>
                </div>
              </a>
              <a href="mailto:kdcleanspro@gmail.com" className="faq__contact-link">
                <FontAwesomeIcon icon={faEnvelope} />
                <div>
                  <strong>kdcleanspro@gmail.com</strong>
                  <span>Réponse sous 24h</span>
                </div>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}