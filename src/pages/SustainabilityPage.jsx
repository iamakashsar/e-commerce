import React from 'react';

// Define the data for the key metrics for a clean separation of data and structure
const METRICS_DATA = [
    { value: '100%', label: 'Recycled Metals Used', description: 'Zero reliance on newly mined gold or silver.' },
    { value: '250+', label: 'Trees Planted Annually', description: 'Offsetting our operational carbon footprint.' },
    { value: 'Certified', label: 'Conflict-Free Diamonds', description: 'All stones GIA and Kimberley Process certified.' },
    { value: '75%', label: 'Local Artisan Workforce', description: 'Supporting community crafts and fair wages.' },
];

function SustainabilityPage() {
  return (
    <>
      {/* Hero Header */}
      <section className="bg-success text-white text-center py-5 shadow-lg" 
               style={{ backgroundImage: "url('https://via.placeholder.com/1500x300/4CAF50/FFFFFF?text=Ethical+Sourcing+Header')" }}>
        <div className="container py-5">
          <h1 className="display-4 fw-bold">Transparency. Quality. Legacy.</h1>
          <p className="lead fs-5">Our commitment to sustainable luxury starts at the source.</p>
        </div>
      </section>

      {/* Main Narrative Section */}
      <section className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <h2 className="text-center mb-4 fw-bold text-success">The Trivyxa Standard</h2>
            <p className="fs-5 text-muted text-center mb-5">
              We go beyond compliance to build a traceable and responsible supply chain. Every piece you purchase is a promise to the planet and the people who crafted it.
            </p>

            <div className="row g-4">
              <div className="col-md-6">
                <h3 className="fw-bold mb-3">Recycled Gold & Silver</h3>
                <p>
                  Our precious metals are sourced exclusively from reputable North American refiners who reclaim gold and silver from existing jewelry and industrial materials. This eliminates the harmful environmental impact associated with traditional mining, ensuring your piece is beautifully guilt-free.
                </p>
              </div>
              <div className="col-md-6">
                <h3 className="fw-bold mb-3">Ethical Gemstone Sourcing</h3>
                <p>
                  Every gemstone, from our smallest accent diamonds to our central sapphires, is verified conflict-free. We partner directly with small, responsible mines and suppliers who prioritize safe working conditions, fair wages, and minimize environmental disruption.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UNIQUE SECTION 1: Sustainability Metrics (Quantifiable Trust) */}
      <section className="bg-light py-5">
          <div className="container">
              <h2 className="text-center fw-bold mb-5">Our Impact In Numbers</h2>
              <div className="row text-center g-4">
                  {METRICS_DATA.map((metric, index) => (
                      <div className="col-lg-3 col-sm-6" key={index}>
                          <div className="card p-4 h-100 border-0 shadow-sm bg-white">
                              <h3 className="display-4 fw-bold text-success mb-2">{metric.value}</h3>
                              <p className="fw-bold text-dark">{metric.label}</p>
                              <p className="small text-muted">{metric.description}</p>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* UNIQUE SECTION 2: Transparency Tracker (Interactive Storytelling) */}
      <section className="container py-5">
        <h2 className="text-center fw-bold mb-5">See Your Jewellery's Journey</h2>
        <div className="card p-4 p-md-5 shadow-lg border-0 bg-info bg-opacity-10">
            <h3 className="fw-bold text-primary mb-4">The Gold Lifecycle Tracker</h3>
            <div className="row align-items-center">
                <div className="col-md-3 text-center mb-3 mb-md-0">
                    <span className="fs-1 d-block">♻️</span>
                    <p className="fw-bold mb-0">Reclamation</p>
                    <p className="small text-muted">Scrap Metal</p>
                </div>
                <div className="col-md-2 text-center">
                    <i className="bi bi-arrow-right fs-2 text-success"></i>
                    <p className="small text-muted">Purification</p>
                </div>
                <div className="col-md-3 text-center mb-3 mb-md-0">
                    <span className="fs-1 d-block">🔥</span>
                    <p className="fw-bold mb-0">Casting</p>
                    <p className="small text-muted">Trivyxa Workshop</p>
                </div>
                <div className="col-md-2 text-center">
                    <i className="bi bi-arrow-right fs-2 text-success"></i>
                    <p className="small text-muted">Setting</p>
                </div>
                <div className="col-md-2 text-center">
                    <span className="fs-1 d-block">📦</span>
                    <p className="fw-bold mb-0">To You</p>
                    <p className="small text-muted">Heirloom Quality</p>
                </div>
            </div>
            <div className="text-center mt-4">
                <p className="small text-dark fw-bold">Want your piece's specific details? Look for the QR code on your Certificate of Authenticity.</p>
                <a href="/traceability" className="btn btn-outline-primary mt-2">
                    Learn About Our Traceability Tech
                </a>
            </div>
        </div>
      </section>
      
      {/* Call to Action to Shop */}
      <section className="bg-dark text-white text-center py-5">
          <h2 className="fw-bold mb-3">Wear Your Values. Shop Sustainably.</h2>
          <a href="/products?filter=sustainable" className="btn btn-warning btn-lg">
              Shop The Ethical Collection &rarr;
          </a>
      </section>
    </>
  );
}

export default SustainabilityPage;