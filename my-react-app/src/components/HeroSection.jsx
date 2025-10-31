import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2 className="hero-text">Your Surveillance Security System</h2>
        <div className="hero-subtext">
          Protecting your space with advanced AI technology
          <div className="hero-icons">
            <span className="icon">🔒</span>
            <span className="icon">👁️</span>
            <span className="icon">🛡️</span>
          </div>
        </div>
      </div>
      <div className="animated-box">
        <div className="box-content">24/7</div>
      </div>
    </section>
  );
};

export default HeroSection;
