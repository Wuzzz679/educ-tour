import React, { useState } from 'react';

export default function TourMap() {
  const [activePin, setActivePin] = useState(null);

  const locations = [
    { id: 1, name: "Mactan Airport", day: "Day 1 & 3", top: "46%", left: "64%" },
    { id: 2, name: "Mariosoft Solutions", day: "Day 1", top: "38%", left: "62%" },
    { id: 3, name: "SM Seaside (Lunch)", day: "Day 1", top: "52%", left: "48%" },
    { id: 4, name: "Cubeworks Tech", day: "Day 1 & 2", top: "46%", left: "50%" },
    { id: 5, name: "Bai Hotel", day: "Hotel", top: "50%", left: "58%" },
    { id: 6, name: "Mata Technologies", day: "Day 2", top: "41%", left: "56%" },
    { id: 7, name: "Anjo World Theme Park", day: "Day 2", top: "65%", left: "45%" },
    { id: 8, name: "Sansan Global Dev", day: "Day 3", top: "32%", left: "58%" },
  ];

  return (
    <div className="map-wrapper">
      <div className="map-header">
        <h2>📍 Interactive Tour Map</h2>
        <p>Hover over the glowing nodes to see where Bus C went!</p>
      </div>

      <div className="map-container">
        {/* The actual Cebu Map Image */}
        <div className="map-image-bg"></div>
        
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