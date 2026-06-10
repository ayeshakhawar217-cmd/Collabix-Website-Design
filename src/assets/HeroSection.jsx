import React from 'react';
import './HeroSection.css';

function  HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">From vision to venture</h1>
        <h2 className="hero-description">
          To bridge the gap between startup vision and execution by connecting founders with the right people
          , tools and oppurtunities
        </h2>
        <div className="hero-buttons">
          <button className="btn btn-primary">Explore More</button>
          <button className="btn btn-secondary">Purchase Now</button>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;