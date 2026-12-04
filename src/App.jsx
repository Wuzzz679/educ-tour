import { useState, useEffect, useRef } from 'react';
import Gallery from './components/Gallery';
import JournalEntry from './components/JournalEntry';
import Modal from './components/Modal';
import Home from './components/Home'; 
import TourMap from './components/TourMap'; 
import './App.css';

// --- CINEMATIC SCROLL REVEAL COMPONENT ---
function ScrollReveal({ children }) {
  const domRef = useRef();
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 }); // Triggers when 10% of the section is visible

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div ref={domRef} className={`cinematic-reveal ${isVisible ? 'is-visible' : ''}`}>
      {children}
    </div>
  );
}

function App() {
  const [selectedImg, setSelectedImg] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const certificates = ['/images/cert1.jpg', '/images/cert2.jpg'];
  
  // YOUR EXACT DATA AND IMAGE NAMES
  const tourData = [
    {
      id: "day1",
      day: "Day 1",
      title: "November 25 (Wednesday) - Arrival & Company Visits",
      companies: "Mariosoft Solutions, Inc. & Cubeworks Technology Consulting and Solutions, Inc.",
      extraInfo: "Breakfast at Jollibee | Lunch at Sornac Korean Restaurant | Check-in at Bai Hotel Cebu",
      journalText: "Our Cebu IT Educational Tour started bright and early with a 3:00 AM assembly at Davao Airport. After a smooth flight via Philippine Airlines and a quick Jollibee breakfast, Bus C headed straight to our first destination: Mariosoft Solutions, Inc. in Lapu-Lapu City. Stepping into a real tech company was an eye-opener as we learned about their software solutions and daily operations. For lunch, we enjoyed a hearty authentic Korean Buffet at SM Seaside. Afterward, we visited our second company, Cubeworks Technology Consulting and Solutions, Inc. in Cebu City, where we gained more insights into the IT industry. Finally, we checked into the beautiful Bai Hotel Cebu to rest and recharge for the next day.",
      photos: ['/images/day1-mariosoft-1.jpg', '/images/day1-mariosoft-2.jpg', '/images/day1-lunch.jpg', '/images/day1-cubeworks.jpg', '/images/day1-baihotel.jpg']
    },
    {
      id: "day2",
      day: "Day 2",
      title: "November 26 (Thursday) - Tech & Theme Park",
      companies: "Rivan IT Cebu & Mata Technologies, Inc.",
      extraInfo: "Lunch at Buffet 101 | Evening at Anjo World Theme Park with Snow World",
      journalText: "Day 2 was packed with learning and fun! After a heavy breakfast buffet at Bai Hotel, we visited Rivan IT Cebu along V. Rama Avenue. It was fascinating to see their setups and hear directly from the professionals about their day-to-day work. We then went to SM Seaside for an amazing lunch at Buffet 101 International Cuisine. In the afternoon, we headed to Mata Technologies, Inc. on General Maxilom Avenue for our third company visit, which gave us even more perspective on the tech industry. To cap off the night, we went to Anjo World Theme Park! Experiencing the Snow World was a first for many of us, and enjoying the unlimited rides was the perfect way to unwind.",
      photos: ['/images/day-reakfast.jpg','/images/day2-rivan.jpg', '/images/day2-lunch.jpg','/images/day2-lunch2.jpg','/images/day2-lunch3.jpg','/images/day2-lunch4.jpg','/images/day2-mata.jpg', '/images/day2-mata2.jpg','/images/day2-anjoworld.jpg','/images/day2-anjoworld2.jpg','/images/day2-anjoworld3.jpg','/images/day2-anjoworld4.jpg']
    },
    {
      id: "day3",
      day: "Day 3",
      title: "November 27 (Friday) - Final Visits & Departure",
      companies: "Sansan Global Development Center, Inc.",
      extraInfo: "Lunch at Vikings Luxury Buffet | Pagasa Visayas Planetarium | Departure to Davao",
      journalText: "For our final day, we checked out of Bai Hotel and visited Sansan Global Development Center in Lahug. This company visit was a great way to wrap up our corporate tours, as we saw how a global development center operates. Before heading to the airport, we indulged in a massive feast at Vikings Luxury Buffet at SM City Cebu—definitely the highlight of the day for the whole bus! We then visited the Pagasa Visayas Planetarium for a quick and educational stop before finally heading to Mactan Airport for our flight back to Davao. It was an unforgettable, tiring, but highly rewarding educational tour.",
      photos: ['/images/breakfast.jpg', '/images/breakfast2.jpg','/images/day3-sansan.jpg','/images/day3-sansan2.jpg','/images/day3-sansan3.jpg', '/images/day3-vikings1.jpg','/images/day3-vikings2.jpg','/images/day3-vikings3.jpg', '/images/day3-planetarium.jpg','/images/day3-planetarium2.jpg']
    }
  ];

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      {/* Navbar / Tabs acting as Anchor Links */}
      <nav className="navbar">
        <h1>My Cebu Tour</h1>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#map">Map</a>
          <a href="#certificates">Certificates</a>
          <a href="#day1">Day 1</a>
          <a href="#day2">Day 2</a>
          <a href="#day3">Day 3</a>
        </div>
      </nav>

      {/* Main Content Area - Everything is stacked with Cinematic Reveal */}
      <main>
        
        <div id="home" className="scroll-section">
          <ScrollReveal>
            <Home onEnter={() => scrollToSection('map')} />
          </ScrollReveal>
        </div>

        <div id="map" className="scroll-section">
          <ScrollReveal>
            <section className="section-card">
              <TourMap />
            </section>
          </ScrollReveal>
        </div>

        <div id="certificates" className="scroll-section">
          <ScrollReveal>
            <section className="section-card">
              <h2>📜 Tour Certificates</h2>
              <p>Click on any certificate to view it full size.</p>
              <Gallery images={certificates} onImageClick={setSelectedImg} />
            </section>
          </ScrollReveal>
        </div>

        {tourData.map((data) => (
          <div key={data.id} id={data.id} className="scroll-section">
            <ScrollReveal>
              <section className="section-card">
                <h2>📖 {data.day}: {data.title}</h2>
                <JournalEntry 
                  title={data.title}
                  companies={data.companies}
                  extraInfo={data.extraInfo}
                  journalText={data.journalText}
                  photos={data.photos}
                  onImageClick={setSelectedImg}
                />
              </section>
            </ScrollReveal>
          </div>
        ))}

      </main>

      {selectedImg && (
        <Modal image={selectedImg} allImages={[...certificates, ...tourData.flatMap(d => d.photos)]} onClose={() => setSelectedImg(null)} onImageClick={setSelectedImg} />
      )}

      {showScrollTop && (
        <button className="scroll-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          ↑
        </button>
      )}
    </div>
  );
}

export default App;