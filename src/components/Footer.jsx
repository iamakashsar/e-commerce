import React from 'react';

const Footer = () => {
    const currentYear = 2025; 
    const TRIVYXA_MOTTO = "Trivyxa: Ethical, Handcrafted, Unique.";

    const sections = [
        {
            title: "SHOP",
            links: [
                { name: "New In", to: "/products/new" },
                { name: "Sale Items", to: "/products/sale" },
                { name: "Bridal Jewellery", to: "/products/bridal" },
                { name: "Best Sellers", to: "/products/best-sellers" },
            ],
        },
        {
            title: "ABOUT US",
            links: [
                { name: "Our Story & Artisans", to: "/about/" },
                { name: "Ethical Sourcing", to: "/about/sustainability" },
                { name: "Careers", to: "/about/careers" },
                { name: "Press & Media", to: "/about/press" },
            ],
        },
        {
            title: "CUSTOMER CARE",
            links: [
                { name: "Contact Us / FAQ", to: "/contact" },
                { name: "Shipping & Delivery", to: "/shipping" },
                { name: "Easy Returns Policy", to: "/returns" },
                { name: "Sizing Guide", to: "/sizing" },
            ],
        },
    ];

    return (
        <footer className="bg-dark text-white pt-5 pb-4 mt-auto">
            <div className="container-xl">
                <div className="row justify-content-between">
                    {/* BRAND, MOTTO & NEWSLETTER */}
                    <div className="col-12 col-lg-4 mb-5 mb-lg-0 text-center text-lg-start">
                        <h4 className="fw-bold text-uppercase mb-3 text-primary">Trivyxa</h4>
                        <p className="small text-white-50 mb-4">{TRIVYXA_MOTTO}</p>
                        <h6 className="fw-bold mb-3">JOIN OUR NEWSLETTER</h6>
                        <p className="text-white-50 small mb-3">Get 10% off your first order!</p>
                        <form className="d-flex gap-2 mb-4">
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                className="form-control form-control-sm bg-dark text-white border-secondary" 
                                required
                            />
                            <button type="submit" className="btn btn-sm btn-outline-primary flex-shrink-0">Subscribe</button>
                        </form>
                        <div className="mt-4 pt-2 border-top border-secondary text-center text-lg-start">
                            <a href="#" className="text-white-50 me-3 fs-5" aria-label="Facebook">📘</a>
                            <a href="#" className="text-white-50 me-3 fs-5" aria-label="Instagram">📸</a>
                            <a href="#" className="text-white-50 fs-5" aria-label="Pinterest">📌</a>
                        </div>
                    </div>

                    {/* NAVIGATION LINKS */}
                    {sections.map((section) => (
                        <div key={section.title} className="col-4 col-md-2 mb-4 mb-md-0 text-center text-lg-start">
                            <h6 className="fw-bold mb-3 text-uppercase">{section.title}</h6>
                            <ul className="list-unstyled">
                                {section.links.map((link) => (
                                    <li key={link.name} className="mb-2">
                                        <a 
                                            href={link.to} 
                                            className="text-decoration-none text-white-50 small hover-text-primary transition"
                                            style={{ transition: 'color 0.2s' }}
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* TRUST & PAYMENT ICONS */}
                    <div className="col-12 col-md-4 col-lg-2 mt-4 mt-lg-0 text-center text-lg-start">
                        <h6 className="fw-bold mb-3 text-uppercase">Trusted By</h6>
                        <p className="text-white-50 small mb-2">🔒 100% Secure Checkout</p>
                        <p className="text-white-50 small mb-2">⭐ Premium Quality Guaranteed</p>
                        <div className="mt-3">
                            <h6 className="fw-bold mb-3 text-uppercase">We Accept</h6>
                            <span className="me-2 fs-4" title="Visa">💳</span> 
                            <span className="me-2 fs-4" title="Mastercard">💰</span>
                            <span className="me-2 fs-4" title="American Express">🪙</span>
                            <span className="fs-4" title="UPI/Google Pay">📲</span>
                        </div>
                    </div>
                </div>

                {/* BOTTOM BAR - Legal & Copyright */}
                <div className="row mt-5 pt-3 border-top border-secondary">
                    <div className="col-12 text-center">
                        <p className="text-muted small mb-1">
                            &copy; {currentYear} Trivyxa Designers Jewellery. All rights reserved.
                        </p>
                        <p className="text-muted small mb-0">
                            <a 
                                href="/terms" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-decoration-none text-white-50 hover-text-primary me-3"
                            >
                                Terms & Conditions
                            </a>
                            |
                            <a 
                                href="/privacy" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-decoration-none text-white-50 hover-text-primary ms-3"
                            >
                                Privacy Policy
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
