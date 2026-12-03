import React from 'react';

export default function Home({ onEnter }) {
  return (
    <section className="section-card home-card">
      <div className="home-content">
        <p className="intro-greeting">Welcome to my Portfolio</p>
        <h1 className="intro-name">Russel Ebanez</h1>
        
        <div className="intro-badges">
          <span className="badge">BSIT 3-A</span>
          <span className="badge">ADV103</span>
          <span className="badge highlight-badge">EDUC-CEBU-TOUR</span>
        </div>
        
        <p className="intro-description">
          A compilation of my experiences, learnings, and reflections from our Educational Tour in Cebu.
        </p>

        {/* The Button to navigate to the main portfolio */}
        <button className="enter-btn" onClick={onEnter}>
          Enter Portfolio →
        </button>
      </div>
    </section>
  );
}