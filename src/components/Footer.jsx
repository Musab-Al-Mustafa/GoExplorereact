import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer>
            <div className="footer-grid">
                <div className="footer-col">
                    <Link to="/" className="logo" style={{ color: 'white' }}>Go<span>Explore</span></Link>
                    <p style={{ marginTop: '1rem', color: '#ccc' }}>Your trusted partner for worldwide travel and adventure.</p>
                </div>
                <div className="footer-col">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/services">Services</Link></li>
                        <li><Link to="/gallery">Gallery</Link></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Contact Us</h4>
                    <ul>
                        <li><i className="fas fa-map-marker-alt"></i> 123 Travel Road, NY</li>
                        <li><i className="fas fa-phone"></i> +1 234 567 890</li>
                        <li><i className="fas fa-envelope"></i> info@goexplore.com</li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                &copy; 2026 GoExplore Travel Agency. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
