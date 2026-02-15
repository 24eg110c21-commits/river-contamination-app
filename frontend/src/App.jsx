import React from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import Navbar from './components/shared/Navbar'
import Hero from './components/hero/Hero'
import Dashboard from './components/dashboard/Dashboard'
import AIPrediction from './components/ai-prediction/AIPrediction'
import ContaminationMap from './components/map/ContaminationMap'
import Treatment from './components/treatment/Treatment'
import Research from './components/research/Research'
import Admin from './components/admin/Admin'
import Footer from './components/shared/Footer'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-river-darker">
        <Navbar />
        <main>
          <section id="hero">
            <Hero />
          </section>
          <section id="dashboard">
            <Dashboard />
          </section>
          <section id="ai-prediction">
            <AIPrediction />
          </section>
          <section id="map">
            <ContaminationMap />
          </section>
          <section id="treatment">
            <Treatment />
          </section>
          <section id="research">
            <Research />
          </section>
          <section id="admin">
            <Admin />
          </section>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
