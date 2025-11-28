import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const CONTACT_INFO = {
    phone: "+91 80 5555 1234",
    email: "support@trivyxa.in",
    address: "Trivyxa Atelier, 10th Floor, Prestige Towers, Bengaluru, India",
    whatsapp: "5555123456"
};

const TIME_SLOTS = ["10:00 AM", "11:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

const ContactPage = () => {
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState('');
    const [bookingConfirmed, setBookingConfirmed] = useState(false);

    const handleBooking = () => {
        if (!selectedDate || !selectedTime) return alert("Please select a date and time slot.");
        setBookingConfirmed(true);
    };

    return (
        <>
            {/* Hero Header */}
            <section className="bg-primary text-white text-center py-5" style={{ background: 'linear-gradient(135deg, #4a90e2, #50e3c2)' }}>
                <div className="container py-4">
                    <h1 className="display-4 fw-bold">Connect with the Trivyxa Team</h1>
                    <p className="lead fs-5">We're here to assist with sizing, customization, or any questions about our ethical promise.</p>
                </div>
            </section>

            {/* Main Contact Section */}
            <section className="container py-5">
                <div className="row g-5">

                    {/* Left Column: Contact Form */}
                    <div className="col-lg-6">
                        <h2 className="fw-bold mb-4 text-dark">Send Us a Message</h2>
                        <form className="p-4 border rounded shadow-sm bg-white">
                            <div className="mb-3">
                                <label className="form-label fw-bold small">Full Name</label>
                                <input type="text" className="form-control" placeholder="Your Name" required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-bold small">Email Address</label>
                                <input type="email" className="form-control" placeholder="you@example.com" required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-bold small">Message</label>
                                <textarea className="form-control" rows="5" placeholder="Write your message here..." required></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary w-100 fw-bold shadow-sm">
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Right Column: Meet Artisans & Contact Info */}
                    <div className="col-lg-6">
                        <h2 className="fw-bold mb-4 text-dark">Meet Our Artisans</h2>
                        <p className="text-muted mb-3">
                            Book a 30-minute consultation with our master jeweler for advice on custom pieces, engagement rings, or gemstone selection.
                        </p>

                        {/* Booking Card */}
                        <div className="card p-4 shadow-lg mb-4 border-info rounded-4 bg-white">
                            <h4 className="fw-bold mb-3">Select a Date & Time</h4>
                            {!bookingConfirmed ? (
                                <>
                                    <div className="mb-3">
                                        <DatePicker
                                            selected={selectedDate}
                                            onChange={(date) => setSelectedDate(date)}
                                            minDate={new Date()}
                                            placeholderText="Choose a date"
                                            className="form-control shadow-sm"
                                        />
                                    </div>
                                    <div className="d-flex flex-wrap gap-2 mb-3">
                                        {TIME_SLOTS.map((slot, idx) => (
                                            <button
                                                key={idx}
                                                type="button"
                                                className={`btn ${selectedTime === slot ? 'btn-success text-white' : 'btn-outline-dark'}`}
                                                onClick={() => setSelectedTime(slot)}
                                            >
                                                {slot}
                                            </button>
                                        ))}
                                    </div>
                                    <button className="btn btn-info w-100 fw-bold shadow-sm" onClick={handleBooking}>
                                        Confirm Booking
                                    </button>
                                </>
                            ) : (
                                <div className="alert alert-success text-center mb-0 shadow-sm rounded-3">
                                    ✅ Booking Confirmed for <b>{selectedDate.toDateString()}</b> at <b>{selectedTime}</b>. We’ll contact you via email!
                                </div>
                            )}
                        </div>

                        {/* Direct Contact Details */}
                        <div className="mb-4 p-3 bg-light rounded-3 shadow-sm">
                            <h4 className="fw-bold text-primary mb-3">Direct Support</h4>
                            <p className="mb-1"><b>Email:</b> <a href={`mailto:${CONTACT_INFO.email}`} className="text-decoration-none">{CONTACT_INFO.email}</a></p>
                            <p className="mb-1"><b>Phone:</b> <a href={`tel:${CONTACT_INFO.phone}`} className="text-decoration-none">{CONTACT_INFO.phone}</a></p>
                            <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" className="btn btn-success mt-2 shadow-sm">
                                Chat via WhatsApp
                            </a>
                        </div>

                        {/* Atelier Location */}
                        <div className="p-3 bg-white rounded-3 shadow-sm border">
                            <h4 className="fw-bold text-primary mb-2">Our Atelier</h4>
                            <p>{CONTACT_INFO.address}</p>
                            <p className="small text-muted">Visits by appointment only</p>
                            <a href="https://maps.google.com/?q=Trivyxa+Atelier" target="_blank" className="btn btn-sm btn-outline-dark shadow-sm">
                                View on Map
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Call to Action */}
            <section className="bg-light py-4 text-center">
                <div className="container">
                    <h3 className="fw-bold mb-2">Need a Quick Answer?</h3>
                    <p className="text-muted">Check our Frequently Asked Questions first—you might find what you need instantly!</p>
                    <a href="/faq" className="btn btn-outline-primary btn-lg mt-2 shadow-sm">Go to FAQ Page &rarr;</a>
                </div>
            </section>
        </>
    );
};

export default ContactPage;
