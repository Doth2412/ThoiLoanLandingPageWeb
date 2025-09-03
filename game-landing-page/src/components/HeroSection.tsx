import React, { useState } from 'react';
import './HeroSection.css';
import VideoModal from './VideoModal';

const HeroSection: React.FC = () => {
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section id="hero" className="hero-section">
        <div className="hero-content">
          <h1>Thời Loạn</h1>
          <p>A new era of strategy gaming.</p>
          <button className="cta-button" onClick={() => setModalOpen(true)}>
            Watch Gameplay
          </button>
        </div>
      </section>
      <VideoModal 
        show={isModalOpen} 
        onClose={() => setModalOpen(false)} 
        videoId="3Yc8ZGdGlv8" 
      />
    </>
  );
};

export default HeroSection;
