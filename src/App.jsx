import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import AvantApres from './components/AvantApres'
import Equipe from './components/Equipe'
import Avis from './components/Avis'
import FAQ from './components/FAQ'
import Devis from './components/Devis'
import Footer from './components/Footer'
import './styles/global.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <AvantApres />
        <Equipe />
        <Avis />
        <FAQ />
        <Devis />
      </main>
      <Footer />
    </div>
  )
}

export default App