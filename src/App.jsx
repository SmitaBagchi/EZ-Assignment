import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Features />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
