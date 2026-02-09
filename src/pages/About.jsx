import React from 'react';
import baliImg from '../assets/images/bali.png';
import heroImg from '../assets/images/hero.png';

const About = () => {
    return (
        <>
            <header className="hero small-hero" style={{
                background: `linear-gradient(rgba(0, 128, 128, 0.6), rgba(0, 51, 102, 0.6)), url(${baliImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                <h1>About GoExplore</h1>
                <p>Passionately connecting travelers with extraordinary experiences since 2010.</p>
            </header>

            <section className="about-section">
                <div className="grid">
                    <div className="about-text">
                        <h2>Our Mission</h2>
                        <p>At GoExplore, our mission is to make travel accessible, sustainable, and unforgettable. We believe that exploring the world broadens the mind and soul.</p>
                        <br />
                        <h2>Our Vision</h2>
                        <p>To become the world's most trusted travel companion, providing personalized and high-quality tours that leave a positive impact on both travelers and local communities.</p>
                    </div>
                    <div className="about-img">
                        <img src={heroImg} alt="About Us" style={{ width: '100%', borderRadius: '20px', boxShadow: 'var(--shadow)' }} />
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
