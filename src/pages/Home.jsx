import React from 'react';
import { Link } from 'react-router-dom';
import baliImg from '../assets/images/bali.png';
import parisImg from '../assets/images/paris.png';
import alpsImg from '../assets/images/alps.png';

const Home = () => {
    return (
        <>
            <header className="hero">
                <h1>Explore the World With Us</h1>
                <p>Discover hidden gems, breathtaking landscapes, and unforgettable experiences across the globe.</p>
                <Link to="/services" className="btn btn-primary">Start Your Journey</Link>
            </header>

            <section className="destinations">
                <div className="section-title">
                    <h2>Popular Destinations</h2>
                    <p>Hand-picked locations for your next big adventure.</p>
                </div>
                <div className="grid">
                    <div className="card">
                        <div className="card-img"><img src={baliImg} alt="Bali" /></div>
                        <div className="card-content">
                            <h3>Tropical Bali</h3>
                            <p>Experience the serene beaches and lush jungles of Indonesia.</p>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-img"><img src={parisImg} alt="Paris" /></div>
                        <div className="card-content">
                            <h3>Romantic Paris</h3>
                            <p>Wander through the streets of the world's most romantic city.</p>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-img"><img src={alpsImg} alt="Swiss Alps" /></div>
                        <div className="card-content">
                            <h3>Swiss Alps</h3>
                            <p>Breathtaking mountain views and world-class luxury resorts.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
