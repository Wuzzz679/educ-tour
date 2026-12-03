import React, { useState } from 'react';

export default function TourMap() {
  const [activePin, setActivePin] = useState(null);

  const locations = [
    { id: 1, name: "Mactan Airport", day: "Day 1 & 3", top: "45%", left: "85%" },
    { id: 2, name: "Mariosoft Solutions", day: "Day 1", top: "35%", left: "75%" },
    { id: 3, name: "SM Seaside (Lunch)", day: "Day 1", top: "65%", left: "55%" },
    { id: 4, name: "Cubeworks Tech", day: "Day 1 & 2", top: "40%", left: "50%" },
    { id: 5, name: "Bai Hotel", day: "Hotel", top: "42%", left: "60%" },
    { id: 6, name: "Mata Technologies", day: "Day 2", top: "30%", left: "55%" },
    { id: 7, name: "Anjo World Theme Park", day: "Day 2", top: "80%", left: "40%" },
    { id: 8, name: "Sansan Global Dev", day: "Day 3", top: "25%", left: "45%" },
  ];

  return (
    <div className="map-wrapper">
      <div className="map-header">
        <h2>📍 Interactive Tour Map</h2>
        <p>Hover over the glowing nodes to see where Bus C went!</p>
      </div>

      <div className="map-container">
        <div className="map-grid"></div>
        
        {locations.map((loc) => (
          <div
            key={loc.id}
            className="map-pin"
            style={{ top: loc.top, left: loc.left }}
            onMouseEnter={() => setActivePin(loc.id)}
            onMouseLeave={() => setActivePin(null)}
          >
            <div className={`pin-dot ${activePin === loc.id ? 'active' : ''}`}></div>
            
            <div className={`pin-tooltip ${activePin === loc.id ? 'show' : ''}`}>
              <strong>{loc.name}</strong>
              <span>{loc.day}</span>
            </div>
          </div>
        ))}
        
        <div className="map-label">CEBU ISLAND</div>
      </div>
    </div>
  );
}