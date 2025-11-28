import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles

// Placeholder team data
const TEAM_MEMBERS = [
  { 
    name: "Anya Sharma", 
    title: "Founder & Creative Director", 
    bio: "Visionary behind Trivyxa's commitment to modern elegance and ethical sourcing.",
    img: "https://via.placeholder.com/150/A3E4D7/000000?text=Anya"
  },
  { 
    name: "Vikram Kumar", 
    title: "Master Goldsmith", 
    bio: "A third-generation artisan ensuring every piece meets our heirloom quality standard.",
    img: "https://via.placeholder.com/150/F9E79F/000000?text=Vikram"
  },
];

const AboutPage = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // animate once, 1s duration
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section 
        className="bg-dark text-white text-center py-5"
        style={{ 
          backgroundImage: "url('https://via.placeholder.com/1500x450/34495E/FFFFFF?text=About+Us+Header')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
        data-aos="fade-up"
      >
        <div className="container py-5" style={{ backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: '12px' }}>
          <h1 className="display-3 fw-bold">The Art of Conscientious Luxury</h1>
          <p className="lead fs-5">Trivyxa is where timeless design meets a future-forward ethical promise.</p>
        </div>
      </section>

      {/* Section 1: Story & Legacy */}
      <section className="container py-5" data-aos="fade-right">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h2 className="fw-bold mb-3 text-primary">From Vision to Heirloom</h2>
            <p className="fs-5 text-muted">
              Founded in 2015, Trivyxa was born from the belief that <strong>luxury shouldn't cost the Earth.</strong> 
              Our workshop began with one principle: creating breathtaking jewellery using only <strong>100% recycled precious metals</strong> 
              and ethically-sourced gemstones.
            </p>
            <p>
              Trivyxa combines 'Treasure' and 'Vision,' symbolizing our commitment to craftsmanship and sustainable practices. Every piece carries history and hope for a better tomorrow.
            </p>
            <a href="/products" className="btn btn-outline-dark mt-3">Shop Our Ethical Collection &rarr;</a>
          </div>
          <div className="col-lg-6" data-aos="fade-left">
            <img 
              src="https://via.placeholder.com/600x400/D2B4DE/000000?text=Trivyxa+Workshop" 
              alt="Goldsmith workshop with tools and jewellery" 
              className="img-fluid rounded shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Craftsmanship & Quality */}
      <section className="bg-light py-5" data-aos="fade-up">
        <div className="container">
          <h2 className="text-center fw-bold mb-5 text-dark">The Handcrafted Difference</h2>
          <div className="row g-4 text-center">
            <div className="col-md-4" data-aos="zoom-in" data-aos-delay="100">
              <span className="display-4 text-warning">🔧</span>
              <h3 className="fw-bold mt-2">Precision & Detail</h3>
              <p className="text-muted">
                Every piece is individually crafted by in-house master artisans, ensuring enduring beauty and unmatched quality.
              </p>
            </div>
            <div className="col-md-4" data-aos="zoom-in" data-aos-delay="200">
              <span className="display-4 text-warning">💍</span>
              <h3 className="fw-bold mt-2">Ethical Materials</h3>
              <p className="text-muted">
                Recycled gold and ethically certified gemstones guarantee transparency and sustainability in every design.
              </p>
            </div>
            <div className="col-md-4" data-aos="zoom-in" data-aos-delay="300">
              <span className="display-4 text-warning">♾️</span>
              <h3 className="fw-bold mt-2">Lifetime Promise</h3>
              <p className="text-muted">
                Complimentary Lifetime Warranty on manufacturing defects, paired with ongoing care and support for your jewellery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Meet the Team */}
      <section className="container py-5">
        <h2 className="text-center fw-bold mb-5" data-aos="fade-up">Meet the Artisans Behind Trivyxa</h2>
        <div className="row justify-content-center g-4">
          {TEAM_MEMBERS.map((member, index) => (
            <div className="col-lg-5 col-md-6" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="card h-100 border-0 shadow-sm p-4 text-center">
                <img 
                  src={member.img} 
                  alt={`Portrait of ${member.name}`} 
                  className="rounded-circle mx-auto mb-3" 
                  style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                />
                <h4 className="fw-bold mb-1">{member.name}</h4>
                <p className="text-primary small fw-bold">{member.title}</p>
                <p className="text-muted small">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-info bg-opacity-10 py-5" data-aos="fade-up">
        <div className="container text-center">
          <h2 className="fw-bold mb-3 text-dark">Have Questions About Our Promise?</h2>
          <p className="lead text-muted mb-4">
            Transparency is at the heart of Trivyxa. Reach out to learn more about certifications or schedule a private consultation.
          </p>
          <a href="/contact" className="btn btn-primary btn-lg me-3">Contact Us</a>
          <a href="/sustainability" className="btn btn-outline-dark btn-lg">View Our Ethical Commitment</a>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
