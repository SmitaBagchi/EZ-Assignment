import React from 'react'
export default function Features(){
  return (
    <section id="features" className="features">
      <div className="container">
        <h2 className="section-title reveal">What we offer</h2>
        <div className="feature-grid">
          <div className="feature reveal">
            <img src="/src/assets/feature-dashboard.svg" alt="" className="feature-img" />
            <h3>Scalable Dashboards</h3>
            <p>Real-time insights and automation for experiments and results.</p>
          </div>
          <div className="feature reveal">
            <img src="/src/assets/feature-integration.svg" alt="" className="feature-img" />
            <h3>Secure Integrations</h3>
            <p>Connect instruments, LIMS, and data pipelines securely.</p>
          </div>
          <div className="feature reveal">
            <img src="/src/assets/feature-workflow.svg" alt="" className="feature-img" />
            <h3>Custom Workflows</h3>
            <p>Tailored solutions that fit your lab processes.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
