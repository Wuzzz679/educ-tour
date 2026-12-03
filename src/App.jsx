import { useState, useEffect } from 'react';
import Gallery from './components/Gallery';
import JournalEntry from './components/JournalEntry';
import Modal from './components/Modal';
import Home from './components/Home'; 
import TourMap from './components/TourMap'; // Imported the Map
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home'); 
  const [selectedImg, setSelectedImg] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const certificates = ['/images/cert1.jpg', '/images/cert2.jpg'];
  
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

  const navigateTo = (view) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeDayData = tourData.find(d => d.id === currentView);

  return (
    <div className="app-container">
      {/* Navbar / Tabs */}
      <nav className="navbar">
        <h1>My Cebu Tour</h1>
        <div className="nav-links">
          <button className={currentView === 'home' ? 'active-nav' : ''} onClick={() => navigateTo('home')}>Home</button>
          <button className={currentView === 'map' ? 'active-nav' : ''} onClick={() => navigateTo('map')}>Map</button>
          <button className={currentView === 'certificates' ? 'active-nav' : ''} onClick={() => navigateTo('certificates')}>Certificates</button>
          <button className={currentView === 'day1' ? 'active-nav' : ''} onClick={() => navigateTo('day1')}>Day 1</button>
          <button className={currentView === 'day2' ? 'active-nav' : ''} onClick={() => navigateTo('day2')}>Day 2</button>
          <button className={currentView === 'day3' ? 'active-nav' : ''} onClick={() => navigateTo('day3')}>Day 3</button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main key={currentView} className="page-transition">
        
        {/* HOME PAGE */}
        {currentView === 'home' && (
          <Home onEnter={() => navigateTo('map')} />
        )}

        {/* INTERACTIVE MAP PAGE */}
        {currentView === 'map' && (
          <section className="section-card">
            <TourMap />
            <div className="page-navigation">
               <button className="prev-btn" onClick={() => navigateTo('home')}>← Back to Home</button>
               <button className="next-btn" onClick={() => navigateTo('certificates')}>View Certificates →</button>
            </div>
          </section>
        )}

        {/* CERTIFICATES PAGE */}
        {currentView === 'certificates' && (
          <section className="section-card">
            <h2>📜 Tour Certificates</h2>
            <p>Click on any certificate to view it full size.</p>
            <Gallery images={certificates} onImageClick={setSelectedImg} />
            
            <div className="page-navigation">
               <button className="prev-btn" onClick={() => navigateTo('map')}>← Back to Map</button>
               <button className="next-btn" onClick={() => navigateTo('day1')}>Proceed to Day 1 →</button>
            </div>
          </section>
        )}

        {/* DAY PAGES */}
        {activeDayData && (
          <section className="section-card">
            <h2>📖 {activeDayData.day}: {activeDayData.title}</h2>
            <JournalEntry 
              title={activeDayData.title}
              companies={activeDayData.companies}
              extraInfo={activeDayData.extraInfo}
              journalText={activeDayData.journalText}
              photos={activeDayData.photos}
              onImageClick={setSelectedImg}
            />

            <div className="page-navigation">
              {currentView !== 'day1' ? (
                <button className="prev-btn" onClick={() => navigateTo(currentView === 'day2' ? 'day1' : 'day2')}>
                  ← Previous Day
                </button>
              ) : (
                <button className="prev-btn" onClick={() => navigateTo('certificates')}>
                  ← Back to Certificates
                </button>
              )}

              {currentView !== 'day3' && (
                <button className="next-btn" onClick={() => navigateTo(currentView === 'day1' ? 'day2' : 'day3')}>
                  Next Day →
                </button>
              )}
            </div>
          </section>
        )}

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