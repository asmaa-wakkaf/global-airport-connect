import React, { useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import '../assets/style-home.css';

import banner1 from '../assets/banner1.jpg';
import banner2 from '../assets/banner2.jpg';
import banner3 from '../assets/banner3.jpg';
import destUae from '../assets/destination-uae.jpg';
import destFrance from '../assets/destination-france.jpg';
import destGermany from '../assets/destination-germany.jpg';

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  useEffect(() => {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;

    function showSlide(index) {
      slides.forEach(slide => slide.classList.remove('active-slide'));
      dots.forEach(dot => dot.classList.remove('active'));

      if (slides[index] && dots[index]) {
        slides[index].classList.add('active-slide');
        dots[index].classList.add('active');
      }
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    }

    let slideInterval = setInterval(nextSlide, 4000);

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        currentIndex = index;
        showSlide(currentIndex);
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 4000);
      });
    });

    return () => clearInterval(slideInterval);
  }, []);

  const swapLocations = () => {
    const from = document.getElementById('fromLocation');
    const to = document.getElementById('toLocation');
    if (from && to) {
      const temp = from.value;
      from.value = to.value;
      to.value = temp;
    }
  };

  const scrollDestinations = (direction) => {
    const container = document.getElementById('destinationsScroll');
    if (container) {
      const scrollAmount = 330;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="app-wrapper">
      <header className="web-header">
        <Link to="/home" className="ac-brand" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <span className="ac-brand-mark" aria-hidden="true" style={{ width: '40px', height: '40px', display: 'grid', placeItems: 'center', border: '2px solid #a3b8e0', borderRadius: '12px', color: '#a3b8e0', fontSize: '20px', fontWeight: '800', background: 'rgba(72, 102, 158, 0.2)' }}>A<span>✈</span></span>
          <span className="ac-brand-copy" style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
            <strong style={{ font: '800 16px Manrope, sans-serif', color: '#ffffff' }}>Global Airport <em>Connect</em></strong>
            <small style={{ marginTop: '3px', color: '#a3b8e0', fontSize: '8px', letterSpacing: '1px', textTransform: 'uppercase' }}>Airport Services Platform</small>
          </span>
        </Link>
        <nav className="web-nav">
          <Link to="/home" className={currentPath === '/home' ? 'active' : ''}>Home</Link>
          <Link to="/trips">Trips</Link>
          <Link to="/wallet">Wallet</Link>
          <Link to="/services">Services</Link>
          <Link to="/map">Maps & Gate</Link>
        </nav>
        <div className="user-profile" onClick={() => navigate('/profile')}>
          <span>👤 Profile</span>
        </div>
      </header>

      <main className="full-web-container">
        <section className="hero-banner-section">
          <div className="slider-container">
            <img src={banner1} className="slide active-slide" alt="Airport 1" />
            <img src={banner2} className="slide" alt="Airport 2" />
            <img src={banner3} className="slide" alt="Airport 3" />
          </div>
          
          <div className="slider-dots">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>

          <div className="banner-title">
            <h1>UNFORGETTABLE FLIGHTS, UNMATCHED SERVICES</h1>
          </div>
        </section>

        <section className="booking-section">
          <div className="tabs-header">
            <button className="tab-btn active-tab" onClick={() => navigate('/home')}>Trips</button>
            <button className="tab-btn" onClick={() => navigate('/trips')}>My Bookings</button>
            <button className="tab-btn" onClick={() => navigate('/wallet')}>Wallet</button>
            <button className="tab-btn" onClick={() => navigate('/services')}>Services</button>
            <button className="tab-btn" onClick={() => navigate('/map')}>Map</button>
          </div>

          <div className="search-card-grid">
            <div className="input-box">
              <label>From</label>
              <input type="text" id="fromLocation" defaultValue="Syria (Damascus)" />
            </div>
            
            <div className="swap-btn-container">
              <button className="swap-icon-btn" onClick={swapLocations} type="button" title="Swap Locations">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 16V4m0 0L3 8m4-4l4 4m6 4v12m0 0l4-4m-4 4l-4-4"/>
                </svg>
              </button>
            </div>

            <div className="input-box">
              <label>To Country</label>
              <input type="text" id="toLocation" defaultValue="United Arab Emirates (Dubai)" />
            </div>

            <button className="search-flights-btn" type="button" onClick={() => alert('Searching flights...')}>
              Search Flights
            </button>
          </div>
        </section>

        <section className="destinations-section">
          <h2 className="section-title centered-title">Popular Trips & Destinations</h2>

          <div className="trips-wrapper">
            <button className="scroll-arrow-btn left-arrow" onClick={() => scrollDestinations('left')}>
              ❮
            </button>

            <div className="destinations-scroll-container" id="destinationsScroll">
              <div className="destination-card">
                <img src={destUae} alt="Dubai" />
                <div className="dest-info">
                  <h3>Dubai, UAE</h3>
                  <p>Explore the Burj Khalifa & nightlife</p>
                  <button className="book-dest-btn" onClick={() => alert('Booked Dubai')}>Book Flight</button>
                </div>
              </div>

              <div className="destination-card">
                <img src={destFrance} alt="France" />
                <div className="dest-info">
                  <h3>Paris, France</h3>
                  <p>Experience the city of lights</p>
                  <button className="book-dest-btn" onClick={() => alert('Booked Paris')}>Book Flight</button>
                </div>
              </div>

              <div className="destination-card">
                <img src={destGermany} alt="Germany" />
                <div className="dest-info">
                  <h3>Berlin, Germany</h3>
                  <p>Discover history and culture</p>
                  <button className="book-dest-btn" onClick={() => alert('Booked Berlin')}>Book Flight</button>
                </div>
              </div>
            </div>

            <button className="scroll-arrow-btn right-arrow" onClick={() => scrollDestinations('right')}>
              ❯
            </button>
          </div>
        </section>
      </main>

      <footer className="web-footer-expanded">
        <div className="footer-content">
          <div className="footer-col">
            <div className="ac-brand" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
              <span className="ac-brand-mark" aria-hidden="true" style={{ width: '35px', height: '35px', display: 'grid', placeItems: 'center', border: '2px solid #a3b8e0', borderRadius: '10px', color: '#a3b8e0', fontSize: '18px', fontWeight: '800', background: 'rgba(72, 102, 158, 0.2)' }}>A<span>✈</span></span>
              <span className="ac-brand-copy" style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
                <strong style={{ font: '800 15px Manrope, sans-serif', color: '#ffffff' }}>Global Airport <em>Connect</em></strong>
              </span>
            </div>
            <p>Your premier platform for seamless flight bookings, catering orders, and airport navigation.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/home">Home</Link></li>
              <li><Link to="/trips">Flight Schedules</Link></li>
              <li><Link to="/services">Services</Link></li> 
              <li><Link to="/map">Airport Map</Link></li>
              <li><Link to="/wallet">Wallet</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact Us</h4>
            <p>📧 support@airportconnect.com</p>
            <p>📞 +963 982 635 930</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Global Airport Connect. All rights reserved.</p>
        </div>
      </footer>

      <button className="ai-chat-btn" onClick={() => navigate('/chat')} title="AI Travel Assistant">
        <div className="ai-icon-pulse">
          <i className="fa-solid fa-robot"></i>
        </div>
      </button>
    </div>
  );
}