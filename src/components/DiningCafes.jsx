import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../assets/style-dining.css';
import restaurantImg from '../assets/Restaurants.jpg';
import coffeeImg from '../assets/Coffee.jpg';

const diningPlacesData = [
  {
    id: 1,
    name: 'Sky Lounge & Grill',
    category: 'Restaurants',
    terminal: 'Terminal 1 - Gate A1',
    rating: '4.9',
    waitTime: '10-15 mins',
    status: 'Open',
    image: restaurantImg,
    query: 'dining-sky-lounge'
  },
  {
    id: 2,
    name: 'Sky Barista & Roastery',
    category: 'Coffee',
    terminal: 'Terminal 1 - Gate A2',
    rating: '4.9',
    waitTime: '3-5 mins',
    status: 'Open',
    image: coffeeImg,
    query: 'dining-sky-barista'
  },
  {
    id: 3,
    name: 'Damascus Heritage Kitchen',
    category: 'Traditional',
    terminal: 'Terminal 1 - Departures Hall',
    rating: '4.8',
    waitTime: '8-12 mins',
    status: 'Open',
    image: restaurantImg,
    query: 'dining-damascus-heritage'
  },
  {
    id: 4,
    name: 'Aero Burger & Express',
    category: 'Fast Food',
    terminal: 'Terminal 2 - Food Court',
    rating: '4.7',
    waitTime: '5-8 mins',
    status: 'Open',
    image: restaurantImg,
    query: 'dining-aero-burger'
  },
  {
    id: 5,
    name: 'Aero Espresso & Bites',
    category: 'Coffee',
    terminal: 'Terminal 2 - Duty Free',
    rating: '4.7',
    waitTime: '2-4 mins',
    status: 'Open',
    image: coffeeImg,
    query: 'dining-aero-espresso'
  },
  {
    id: 6,
    name: 'Levant Table & Mezze',
    category: 'Traditional',
    terminal: 'Terminal 3 - Arrivals Concourse',
    rating: '4.8',
    waitTime: '10-15 mins',
    status: 'Open',
    image: restaurantImg,
    query: 'dining-levant-table'
  }
];

const categories = ['All', 'Restaurants', 'Coffee', 'Traditional', 'Fast Food'];

export default function DiningCafes() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPlaces = diningPlacesData.filter((place) => {
    const matchesCategory = selectedCategory === 'All' || place.category === selectedCategory;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      place.name.toLowerCase().includes(q) ||
      place.terminal.toLowerCase().includes(q) ||
      place.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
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
          <Link
            to="/services"
            className={currentPath === '/services' || currentPath === '/dining' ? 'active' : ''}
          >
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

        <section className="dining-hero-panel">
          <div className="dining-hero-text">
            <h1>Dining & Cafes</h1>
            <p>Explore restaurants, traditional dishes, fast food, and coffee bars across terminals</p>
          </div>

          <div className="dining-search-box">
            <span className="dining-search-icon">🔍</span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by restaurant, cafe, or terminal..."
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

          <div className="dining-filter-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`dining-filter-btn ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <section className="dining-grid">
          {filteredPlaces.length > 0 ? (
            filteredPlaces.map((place) => (
              <article key={place.id} className="dining-card">
                <div className="dining-card-media">
                  <img src={place.image} alt={place.name} />
                  <span className="dining-open-badge">{place.status}</span>
                </div>

                <div className="dining-card-body">
                  <div className="dining-card-top">
                    <h3>{place.name}</h3>
                    <span className="dining-rating">⭐ {place.rating}</span>
                  </div>

                  <p className="dining-terminal">📍 {place.terminal}</p>

                  <div className="dining-card-footer">
                    <span className="dining-wait">⏱️ {place.waitTime}</span>
                    <button
                      type="button"
                      className="dining-locate-btn"
                      onClick={() => navigate(`/map?query=${place.query}`)}
                    >
                      Locate on Map →
                    </button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="empty-dining-state">
              <p>No dining places or cafes matched your current filter or search.</p>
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