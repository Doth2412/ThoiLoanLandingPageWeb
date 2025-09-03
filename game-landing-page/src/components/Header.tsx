import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <nav className="nav">
        <a href="#hero">Home</a>
        <a href="#features">Gameplay</a>
        <a href="#tech-stack">Tech Stack</a>
        <a href="#about">About Me</a>
      </nav>
    </header>
  );
};

export default Header;
