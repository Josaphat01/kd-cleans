import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'

const navLinks = [
  { label: 'Accueil', to: 'hero' },
  { label: 'Services', to: 'services' },
  { label: 'Avant/Après', to: 'avant-apres' },
  { label: 'Notre équipe', to: 'equipe' },
  { label: 'Avis', to: 'avis' },
  { label: 'FAQ', to: 'faq' },
  { label: 'Contact', to: 'devis' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">

        {/* LOGO */}
        <div className="navbar__logo">
          <span className="logo-kb">KD</span>
          <span className="logo-cleans"> Cleans</span>
          <span className="logo-dot">.</span>
        </div>

        {/* LIENS DESKTOP */}
        <nav className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={600}
              offset={-80}
              className="navbar__link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="devis"
            smooth={true}
            duration={600}
            offset={-80}
            className="btn-primary navbar__cta"
            onClick={() => setMenuOpen(false)}
          >
            Devis gratuit
          </Link>
        </nav>

        {/* BURGER MENU */}
        <button
          className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </header>
  )
}