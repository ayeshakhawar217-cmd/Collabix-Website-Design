import React from 'react';
import './KeyFeatures.css';

const features = [
  {
    title: 'Smart Matchmaking',
    description: 'Connect with the most relevant collaborators based on your needs and goals.',
  },
  {
    title: 'Pitch Deck Sharing',
    description: 'Easily upload and share your pitch deck with potential investors and partners.',
  },
  {
    title: 'Real-Time Chat',
    description: 'Communicate instantly with your network using secure built-in messaging.',
  },
  {
    title: 'Virtual Collab Rooms',
    description: 'Collaborate in real-time with team members and advisors in dedicated spaces.',
  },
  // Removed the 5th block
];

const KeyFeatures = () => {
  return (
    <section className="features-section">
      <div className="features-intro">
        <h2 className="features-title">EVERYTHING IS POSSIBLE WITH US</h2>
        <p className="features-description">
          Collabix connects entrepreneurs with the right investors, consultants, and retailers through smart matchmaking.
          It offers a collaborative space and essential tools to help startups grow faster and smarter.
        </p>
        <button className="features-button">User Guide</button>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default KeyFeatures;