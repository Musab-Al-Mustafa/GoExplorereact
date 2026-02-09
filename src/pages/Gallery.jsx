import React from 'react';
import heroImg from '../assets/images/hero.png';
import baliImg from '../assets/images/bali.png';
import parisImg from '../assets/images/paris.png';
import alpsImg from '../assets/images/alps.png';

const Gallery = () => {
    return (
        <>
            <header className="hero small-hero" style={{
                background: `linear-gradient(rgba(0, 51, 102, 0.6), rgba(0, 51, 102, 0.6)), url(${alpsImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                <h1>Our Travel Gallery</h1>
                <p>Captured moments from around the world.</p>
            </header>

            <section className="gallery">
                <div className="gallery-grid">
                    <div className="gallery-item"><img src={heroImg} alt="Travel 1" /></div>
                    <div className="gallery-item"><img src={baliImg} alt="Travel 2" /></div>
                    <div className="gallery-item"><img src={parisImg} alt="Travel 3" /></div>
                    <div className="gallery-item"><img src={alpsImg} alt="Travel 4" /></div>
                    <div className="gallery-item"><img src={baliImg} alt="Travel 5" /></div>
                    <div className="gallery-item"><img src={heroImg} alt="Travel 6" /></div>
                </div>
            </section>
        </>
    );
};

export default Gallery;
