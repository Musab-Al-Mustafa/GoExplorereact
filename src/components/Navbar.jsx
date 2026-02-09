import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className={isScrolled ? 'scrolled' : ''}>
            <Link to="/" className="logo">Go<span>Explore</span></Link>
            <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                <li><NavLink to="/" onClick={() => setIsMenuOpen(false)}>Home</NavLink></li>
                <li><NavLink to="/about" onClick={() => setIsMenuOpen(false)}>About</NavLink></li>
                <li><NavLink to="/services" onClick={() => setIsMenuOpen(false)}>Services</NavLink></li>
                <li><NavLink to="/gallery" onClick={() => setIsMenuOpen(false)}>Gallery</NavLink></li>
                <li><NavLink to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</NavLink></li>
            </ul>
            <div className="mobile-toggle" onClick={toggleMenu}>
                <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </div>
        </nav>
    );
};

export default Navbar;
