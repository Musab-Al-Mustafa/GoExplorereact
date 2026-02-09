import React from 'react';
import heroImg from '../assets/images/hero.png';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
    };

    return (
        <>
            <header className="hero small-hero" style={{
                background: `linear-gradient(rgba(0, 51, 102, 0.6), rgba(0, 51, 102, 0.6)), url(${heroImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                <h1>Contact Us</h1>
                <p>We're here to help you plan your next adventure.</p>
            </header>

            <section className="contact">
                <div className="grid">
                    <div className="contact-form-container">
                        <h2>Send us a message</h2>
                        <form id="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <input type="text" placeholder="Your Name" required />
                            </div>
                            <div className="form-group">
                                <input type="email" placeholder="Your Email" required />
                            </div>
                            <div className="form-group">
                                <textarea placeholder="Your Message" rows="5" required></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary">Send Message</button>
                        </form>
                    </div>
                    <div className="contact-info">
                        <h2>Our Office</h2>
                        <p><i className="fas fa-map-marker-alt"></i> 123 Travel Avenue, Adventure City, NY 10001</p>
                        <p><i className="fas fa-phone"></i> +1 (555) 123-4567</p>
                        <p><i className="fas fa-envelope"></i> info@goexplore.com</p>
                        <div className="map-placeholder">
                            <p><i className="fas fa-map"></i> Interactive Map coming soon</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Contact;
