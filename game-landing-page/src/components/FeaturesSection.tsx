import React from 'react';
import './FeaturesSection.css';

interface FeatureProps {
  title: string;
  description: string;
}

const Feature: React.FC<FeatureProps> = ({ title, description }) => {
  return (
    <div className="feature-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

const FeaturesSection: React.FC = () => {
  const features: FeatureProps[] = [
    { title: 'Strategic Gameplay', description: 'Engage in deep, tactical combat.' },
    { title: 'Build Your Base', description: 'Construct and upgrade your fortress.' },
    { title: 'Form Alliances', description: 'Join forces with other players.' },
    { title: 'Epic Battles', description: 'Lead your armies to victory.' },
  ];

  return (
    <section id="features" className="features-section">
      <h2>Gameplay & Features</h2>
      <div className="features-grid">
        {features.map((feature, index) => (
          <Feature key={index} title={feature.title} description={feature.description} />
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
