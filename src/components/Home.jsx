import React, { useState, useEffect } from 'react';

export default function Home({ onEnter }) {
  const [displayName, setDisplayName] = useState('');
  const fullName = "Russel Ebanez";

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      setDisplayName(fullName.slice(0, i));
      i++;
      if (i > fullName.length) clearInterval(typingInterval);
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section className="section-card home-card fade-in">
      <div className="home-content">
        <p className="intro-greeting">Welcome to my Portfolio</p>
        <h1 className="intro-name">
          {displayName}
          <span className="cursor">|</span>
        </h1>
        
        <div className="intro-badges">
          <span className="badge">BSIT 3-A</span>
          <span className="badge">ADV103</span>
          <span className="badge highlight-badge">EDUC-CEBU-TOUR</span>
        </div>
        
        <p className="intro-description">
          A compilation of my experiences, learnings, and reflections from our Educational Tour in Cebu.
        </p>

        <button className="enter-btn" onClick={onEnter}>
          Scroll Down ↓
        </button>
      </div>
    </section>
  );
}