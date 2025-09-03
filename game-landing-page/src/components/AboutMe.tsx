import React, { useState } from 'react';
import profileImage from '../assets/ngo dong thuc.jpg';
import './AboutMe.css';

const AboutMe: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <section id="about" className="about-me-section">
      <h2>About Me</h2>
      <div className="profile-pic">
        <img src={profileImage} alt="Ngo Dong Thuc" />
      </div>
      <p className="short-intro">
        Hello, I'm Ngo Dong Thuc. With a passion for game development and building interactive web applications, I'm always looking for opportunities to learn and apply new technologies to my products.
      </p>
      
      {isExpanded && (
        <div className="long-intro">
          <h4>Main Skills:</h4>
          <ul>
            <li><strong>Frontend:</strong> React, TypeScript, JavaScript (ES6+), HTML5, CSS3</li>
            <li><strong>Backend:</strong> Node.js, Java (Bitzero)</li>
            <li><strong>Game Dev:</strong> Unity, Cocos Creator</li>
            <li><strong>Tools:</strong> Git, Unity Version Control</li>
          </ul>
          <p>
            My goal is to become a professional full-stack game developer, capable of building complete products from idea to deployment.
          </p>
        </div>
      )}

      <button onClick={toggleReadMore} className="read-more-btn">
        {isExpanded ? 'Show less' : 'Read more about me'}
      </button>
    </section>
  );
};

export default AboutMe;
