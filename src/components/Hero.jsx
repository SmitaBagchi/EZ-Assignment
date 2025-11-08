import React, {useEffect} from 'react'

export default function Hero(){
  useEffect(()=> {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver((entries)=> {
      entries.forEach(e=> {
        if (e.isIntersecting) { e.target.classList.add('in-view') }
      })
    }, {threshold: 0.15})
    els.forEach(el=> io.observe(el))
    return ()=> io.disconnect()
  },[])
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-left reveal">
          <div className="eyebrow">Trusted by researchers & labs</div>
          <h1 className="hero-title">Build faster. Test smarter.</h1>
          <p className="hero-sub">Modern software and thoughtful UX to accelerate lab workflows — dashboards, integrations, and supportive tooling.</p>
          <div className="hero-cta">
            <a className="btn primary" href="#contact">Get in touch</a>
            <a className="btn ghost" href="#features">See features</a>
          </div>
        </div>
        <div className="hero-right reveal">
          <div className="visual-card">
            <img src="/src/assets/hero-lab.svg" alt="lab visual" className="visual-img" />
            <div className="visual-grid">
              <div className="vcol"></div>
              <div className="vcol"></div>
              <div className="vcol"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
