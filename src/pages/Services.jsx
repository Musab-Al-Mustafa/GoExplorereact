import React from 'react';
import baliImg from '../assets/images/bali.png';
import parisImg from '../assets/images/paris.png';
import alpsImg from '../assets/images/alps.png';
import heroImg from '../assets/images/hero.png';

const Services = () => {
    return (
        <>
            <header className="hero small-hero" style={{
                background: `linear-gradient(rgba(0, 51, 102, 0.6), rgba(0, 51, 102, 0.6)), url(${parisImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                <h1>Travel Packages</h1>
                <p>Explore our curated tours designed for every type of traveler.</p>
            </header>

            <section className="services">
                <div className="grid">
                    <div className="card">
                        <div className="card-img"><img src={baliImg} alt="Family Tours" /></div>
                        <div className="card-content">
                            <h3>Family Tours</h3>
                            <p>Fun-filled adventures for the whole family, with child-friendly activities and resorts.</p>
                            <a href="#" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%', textAlign: 'center' }}>Learn More</a>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-img"><img src={parisImg} alt="Honeymoon Trips" /></div>
                        <div className="card-content">
                            <h3>Honeymoon Trips</h3>
                            <p>Romantic getaways to the world's most beautiful destinations for newlyweds.</p>
                            <a href="#" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%', textAlign: 'center' }}>Learn More</a>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-img"><img src={alpsImg} alt="Adventure Tours" /></div>
                        <div className="card-content">
                            <h3>Adventure Tours</h3>
                            <p>For the thrill-seekers: hiking, diving, and exploring the wild side of nature.</p>
                            <a href="#" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%', textAlign: 'center' }}>Learn More</a>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-img"><img src={heroImg} alt="Cultural Trips" /></div>
                        <div className="card-content">
                            <h3>Cultural Trips</h3>
                            <p>Immerse yourself in history, art, and the local traditions of exotic lands.</p>
                            <a href="#" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%', textAlign: 'center' }}>Learn More</a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Services;
