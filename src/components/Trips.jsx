import React from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import '../assets/style-trips.css';

// استيراد الصور المطلوبة للرحلات
import destFrance from '../assets/destination-france.jpg';
import destGermany from '../assets/destination-germany.jpg';
import destUae from '../assets/destination-uae.jpg';
import globeTravel from '../assets/world.jpg';

export default function Trips() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const openBooking = (destination) => {
    alert("Proceeding to book flight to: " + destination);
  };

  return (
    <div className="app-wrapper">
      {/* الهيدر العلوي الموحد مع اللوغو الجديد والاسم */}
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
          <Link to="/trips" className={currentPath === '/trips' ? 'active' : ''}>Trips</Link>
          <Link to="/wallet">Wallet</Link>
          <Link to="/services">Services</Link>
          <Link to="/map">Maps & Gate</Link>
        </nav>
        <div className="user-profile" onClick={() => navigate('/profile')}>
          <span>👤 Profile</span>
        </div>
      </header>

      {/* المحتوى الرئيسي للرحلات */}
      <main className="trips-main-container">
        <div className="page-title-section">
          <h1 className="page-main-title">Available Trips & Special Offers</h1>
          <p className="page-subtitle">Explore top global destinations with exclusive discount prices</p>
        </div>

        <div className="trips-grid-layout">
          
          {/* رحلة فرنسا */}
          <div className="trip-item-card">
            <div className="card-badge">Hot Offer</div>
            <img src={destFrance} alt="France" />
            <div className="trip-details">
              <h3>From Syria To France</h3>
              <p className="flight-type"><i className="fa-solid fa-plane"></i> Direct Flight • Economy Class</p>
              <div className="price-box">
                <span className="old-price">$200</span>
                <span className="arrow-price">➔</span>
                <span className="new-price">$100</span>
              </div>
              <button className="book-dest-btn" onClick={() => openBooking('France')}>Book Flight</button>
            </div>
          </div>

          {/* رحلة ألمانيا */}
          <div className="trip-item-card">
            <img src={destGermany} alt="Germany" />
            <div className="trip-details">
              <h3>From Syria To Germany</h3>
              <p className="flight-type"><i className="fa-solid fa-plane"></i> Direct Flight • Economy Class</p>
              <div className="price-box">
                <span className="old-price">$500</span>
                <span className="arrow-price">➔</span>
                <span className="new-price">$400</span>
              </div>
              <button className="book-dest-btn" onClick={() => openBooking('Germany')}>Book Flight</button>
            </div>
          </div>

          {/* رحلة الإمارات */}
          <div className="trip-item-card">
            <div className="card-badge">Popular</div>
            <img src={destUae} alt="UAE" />
            <div className="trip-details">
              <h3>From Syria To UAE</h3>
              <p className="flight-type"><i className="fa-solid fa-plane"></i> Direct Flight • Business Class</p>
              <div className="price-box">
                <span className="old-price">$450</span>
                <span className="arrow-price">➔</span>
                <span className="new-price">$350</span>
              </div>
              <button className="book-dest-btn" onClick={() => openBooking('UAE')}>Book Flight</button>
            </div>
          </div>

          {/* رحلة كندا */}
          <div className="trip-item-card">
            <img src={globeTravel} alt="Canada" onError={(e)=>{e.target.src=destFrance;}} />
            <div className="trip-details">
              <h3>From Syria To Canada</h3>
              <p className="flight-type"><i className="fa-solid fa-plane"></i> 1 Stop • Economy Class</p>
              <div className="price-box">
                <span className="old-price">$400</span>
                <span className="arrow-price">➔</span>
                <span className="new-price">$300</span>
              </div>
              <button className="book-dest-btn" onClick={() => openBooking('Canada')}>Book Flight</button>
            </div>
          </div>

          {/* رحلة إسبانيا */}
          <div className="trip-item-card">
            <img src={globeTravel} alt="Spain" onError={(e)=>{e.target.src=destUae;}} />
            <div className="trip-details">
              <h3>From Syria To Spain</h3>
              <p className="flight-type"><i className="fa-solid fa-plane"></i> Direct Flight • Economy Class</p>
              <div className="price-box">
                <span className="old-price">$175</span>
                <span className="arrow-price">➔</span>
                <span className="new-price">$125</span>
              </div>
              <button className="book-dest-btn" onClick={() => openBooking('Spain')}>Book Flight</button>
            </div>
          </div>

          {/* رحلة لندن (UK) */}
          <div className="trip-item-card">
            <img src={destGermany} alt="UK" />
            <div className="trip-details">
              <h3>From Syria To UK</h3>
              <p className="flight-type"><i className="fa-solid fa-plane"></i> Direct Flight • Business Class</p>
              <div className="price-box">
                <span className="old-price">$300</span>
                <span className="arrow-price">➔</span>
                <span className="new-price">$200</span>
              </div>
              <button className="book-dest-btn" onClick={() => openBooking('UK')}>Book Flight</button>
            </div>
          </div>

        </div>
      </main>

      {/* الفوتر الموحد بالهوية البصرية */}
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

      {/* زر الشات الذكي النابض */}
      <button className="ai-chat-btn" onClick={() => navigate('/chat')} title="AI Travel Assistant">
        <div className="ai-icon-pulse">
          <i className="fa-solid fa-robot"></i>
        </div>
      </button>
    </div>
  );
}