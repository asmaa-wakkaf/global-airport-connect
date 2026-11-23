import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../assets/style-atms.css';

const atmsData = [
  {
    id: 1,
    bank: 'Syria International Islamic Bank',
    code: 'SIIB',
    terminal: 'Terminal 1 - Gate A',
    status: 'Available',
    distance: '50m away',
    query: 'atms-siib'
  },
  {
    id: 2,
    bank: 'BEMO',
    code: 'BEMO',
    terminal: 'Terminal 2 - Main Hall',
    status: 'Available',
    distance: '120m away',
    query: 'atms-bemo'
  },
  {
    id: 3,
    bank: 'Al-Baraka Bank',
    code: 'BARAKA',
    terminal: 'Terminal 1 - Duty Free',
    status: 'Busy',
    distance: '200m away',
    query: 'atms-baraka'
  },
  {
    id: 4,
    bank: 'Byblos Bank',
    code: 'BYBLOS',
    terminal: 'Terminal 3 - Arrivals',
    status: 'Available',
    distance: '350m away',
    query: 'atms-byblos'
  }
];

export default function AirportAtms() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAtms = atmsData.filter((item) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      item.bank.toLowerCase().includes(q) ||
      item.terminal.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q)
    );
  });

  return (
    <div className="app-wrapper">
      <header className="web-header">
        <Link
          to="/home"
          className="ac-brand"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}
        >
          <span
            className="ac-brand-mark"
            aria-hidden="true"
            style={{
              width: '40px',
              height: '40px',
              display: 'grid',
              placeItems: 'center',
              border: '2px solid #a3b8e0',
              borderRadius: '12px',
              color: '#a3b8e0',
              fontSize: '20px',
              fontWeight: '800',
              background: 'rgba(72, 102, 158, 0.2)'
            }}
          >
            A<span>✈</span>
          </span>
          <span className="ac-brand-copy" style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
            <strong style={{ font: '800 16px Manrope, sans-serif', color: '#ffffff' }}>
              Global Airport <em>Connect</em>
            </strong>
            <small
              style={{
                marginTop: '3px',
                color: '#a3b8e0',
                fontSize: '8px',
                letterSpacing: '1px',
                textTransform: 'uppercase'
              }}
            >
              Airport Services Platform
            </small>
          </span>
        </Link>

        <nav className="web-nav">
          <Link to="/home" className={currentPath === '/home' ? 'active' : ''}>
            Home
          </Link>
          <Link to="/trips" className={currentPath === '/trips' ? 'active' : ''}>
            Trips
          </Link>
          <Link to="/wallet" className={currentPath === '/wallet' ? 'active' : ''}>
            Wallet
          </Link>
          <Link to="/services" className={currentPath === '/services' || currentPath === '/atms' ? 'active' : ''}>
            Services
          </Link>
          <Link to="/map" className={currentPath === '/map' ? 'active' : ''}>
            Map & Gate
          </Link>
        </nav>

        <div className="user-profile" onClick={() => navigate('/profile')}>
          <span>👤 Profile</span>
        </div>
      </header>

      <main className="full-web-container">
        <div className="subpage-top-bar">
          <button type="button" className="back-pill-btn" onClick={() => navigate('/services')}>
            ← Back to Services
          </button>
        </div>

        <section className="atms-hero-panel">
          <div className="atms-hero-text">
            <h1>Airport ATMs</h1>
            <p>Find cash & financial services across terminals</p>
          </div>

          <div className="atm-search-box">
            <span className="atm-search-icon">🔍</span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by bank name or terminal..."
            />
            {searchTerm && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </section>

        <section className="atms-list-grid">
          {filteredAtms.length > 0 ? (
            filteredAtms.map((atm) => (
              <article key={atm.id} className="atm-card">
                <div className="atm-badge-box">
                  <span>{atm.code}</span>
                </div>

                <div className="atm-card-details">
                  <h3>{atm.bank}</h3>
                  <p className="atm-location">📍 {atm.terminal}</p>
                  <div className="atm-meta-row">
                    <span className={`atm-status ${atm.status === 'Available' ? 'is-available' : 'is-busy'}`}>
                      {atm.status}
                    </span>
                    <span className="atm-distance">• {atm.distance}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="atm-route-btn"
                  onClick={() => navigate(`/map?query=${atm.query}`)}
                  title={`Locate ${atm.bank} on map`}
                >
                  ➔
                </button>
              </article>
            ))
          ) : (
            <div className="empty-atms-state">
              <p>No ATMs matched "{searchTerm}". Try searching by bank name or terminal.</p>
            </div>
          )}
        </section>
      </main>

      <footer className="web-footer-expanded">
        <div className="footer-content">
          <div className="footer-col">
            <div
              className="ac-brand"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}
            >
              <span
                className="ac-brand-mark"
                aria-hidden="true"
                style={{
                  width: '35px',
                  height: '35px',
                  display: 'grid',
                  placeItems: 'center',
                  border: '2px solid #a3b8e0',
                  borderRadius: '10px',
                  color: '#a3b8e0',
                  fontSize: '18px',
                  fontWeight: '800',
                  background: 'rgba(72, 102, 158, 0.2)'
                }}
              >
                A<span>✈</span>
              </span>
              <span className="ac-brand-copy" style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
                <strong style={{ font: '800 15px Manrope, sans-serif', color: '#ffffff' }}>
                  Global Airport <em>Connect</em>
                </strong>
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