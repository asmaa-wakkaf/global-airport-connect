import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../assets/style-baggage.css';

export default function BaggageService() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const [activeTab, setActiveTab] = useState('track'); // 'track' | 'lost'
  const [tagNumber, setTagNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [trackingError, setTrackingError] = useState('');

  const [flightNumber, setFlightNumber] = useState('');
  const [bagDescription, setBagDescription] = useState('');
  const [reportSuccess, setReportSuccess] = useState('');

  const handleTrackLuggage = (e) => {
    e.preventDefault();
    const cleaned = tagNumber.trim().toUpperCase();
    if (!cleaned) {
      setTrackingResult(null);
      setTrackingError('Enter tag number and click track.');
      return;
    }

    setTrackingError('');
    setTrackingResult({
      tag: cleaned,
      status: 'In Transit / Loaded',
      carousel: 'Belt #4',
      estimatedArrival: '10 mins'
    });
  };

  const handleSubmitLostReport = (e) => {
    e.preventDefault();
    setReportSuccess('Your lost baggage report has been submitted successfully.');
    setFlightNumber('');
    setBagDescription('');
  };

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
            className={currentPath === '/services' || currentPath === '/baggage' ? 'active' : ''}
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

        <section className="baggage-shell">
          <div className="baggage-top-header">
            <h1>Baggage Service</h1>
            <p>Track your luggage status or submit a lost baggage report quickly</p>
          </div>

          <div className="baggage-tabs-bar" role="tablist" aria-label="Baggage service tabs">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'track'}
              className={`baggage-tab-btn ${activeTab === 'track' ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab('track');
                setReportSuccess('');
              }}
            >
              <span>🧳</span> Track Luggage
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'lost'}
              className={`baggage-tab-btn ${activeTab === 'lost' ? 'is-active is-danger' : ''}`}
              onClick={() => {
                setActiveTab('lost');
                setTrackingError('');
              }}
            >
              <span>⚠️</span> Lost & Found
            </button>
          </div>

          <div className="baggage-panel-content">
            {activeTab === 'track' ? (
              <form className="baggage-form" onSubmit={handleTrackLuggage}>
                <div className="baggage-form-head">
                  <h2>Track Your Luggage Status</h2>
                  <p>Enter your baggage tag number to locate your bag.</p>
                </div>

                <div className="baggage-field-box">
                  <label htmlFor="baggageTagInput">Baggage Tag Number</label>
                  <div className="baggage-input-row">
                    <span className="baggage-input-icon">🏷️</span>
                    <input
                      id="baggageTagInput"
                      type="text"
                      value={tagNumber}
                      onChange={(e) => {
                        setTagNumber(e.target.value);
                        if (trackingError) setTrackingError('');
                      }}
                      placeholder="e.g., BG-98421"
                    />
                  </div>
                </div>

                <button type="submit" className="baggage-primary-btn">
                  Track Luggage
                </button>

                {trackingResult ? (
                  <div className="baggage-status-card">
                    <div className="baggage-status-tag">Tag: {trackingResult.tag}</div>
                    <p className="baggage-status-line">
                      <strong>Status:</strong> <span>{trackingResult.status}</span>
                    </p>
                    <p className="baggage-detail-line">
                      <strong>Carousel Number:</strong> {trackingResult.carousel}
                    </p>
                    <p className="baggage-detail-line">
                      <strong>Estimated Arrival:</strong> {trackingResult.estimatedArrival}
                    </p>
                  </div>
                ) : (
                  <div className="baggage-hint-box">
                    <p>{trackingError || 'Enter tag number and click track.'}</p>
                  </div>
                )}
              </form>
            ) : (
              <form className="baggage-form" onSubmit={handleSubmitLostReport}>
                <div className="baggage-form-head">
                  <h2>Report Lost Luggage</h2>
                  <p>Fill out the details below to submit a lost baggage report.</p>
                </div>

                <div className="baggage-field-box">
                  <label htmlFor="flightNumberInput">Flight Number</label>
                  <div className="baggage-input-row">
                    <span className="baggage-input-icon">✈️</span>
                    <input
                      id="flightNumberInput"
                      type="text"
                      value={flightNumber}
                      onChange={(e) => {
                        setFlightNumber(e.target.value);
                        if (reportSuccess) setReportSuccess('');
                      }}
                      placeholder="e.g., SY-302"
                      required
                    />
                  </div>
                </div>

                <div className="baggage-field-box">
                  <label htmlFor="bagDescriptionInput">Baggage Description (Color, Brand, Size)</label>
                  <textarea
                    id="bagDescriptionInput"
                    rows={4}
                    value={bagDescription}
                    onChange={(e) => {
                      setBagDescription(e.target.value);
                      if (reportSuccess) setReportSuccess('');
                    }}
                    placeholder="e.g., Black Samsonite suitcase..."
                    required
                  />
                </div>

                <button type="submit" className="baggage-danger-btn">
                  Submit Report
                </button>

                {reportSuccess && (
                  <div className="baggage-success-banner" role="status">
                    <span>✓</span>
                    <p>{reportSuccess}</p>
                  </div>
                )}
              </form>
            )}
          </div>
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