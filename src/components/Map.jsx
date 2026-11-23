import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import '../assets/style-map.css';

import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultImage = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultImage;

export default function Map() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const [mapCenter, setMapCenter] = useState([25.2532, 55.3657]);
  const [selectedFacility, setSelectedFacility] = useState({
    name: "Gate B4 - Flight to Dubai",
    location: "Terminal 1, Level 2",
    details: "Boarding on time (EK-982) - Gate closes in 25 mins",
    coords: [25.2532, 55.3657]
  });

  const handleSelectFacility = (name, locationInfo, details, coords) => {
    setSelectedFacility({ name, location: locationInfo, details, coords });
    setMapCenter(coords);
  };

  return (
    <div className="app-wrapper">
      {/* الهيدر العلوي الموحد بالهوية البصرية الجديدة */}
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
          <Link to="/services" className={currentPath === '/services' ? 'active' : ''}>Services</Link>
          <Link to="/map" className={currentPath === '/map' ? 'active' : ''}>Map & Gate</Link>
        </nav>
        <div className="user-profile" onClick={() => navigate('/profile')}>
          <span>👤 Profile</span>
        </div>
      </header>

      {/* المحتوى الرئيسي للخريطة */}
      <main className="map-main-container">
        <div className="page-title-section">
          <h1 className="page-main-title">Interactive Real Airport Map & Gate Guide</h1>
          <p className="page-subtitle">Explore live interactive terminal maps, find your departure gate, and navigate easily</p>
        </div>

        <div className="map-grid-layout">
          
          <div className="map-view-box">
            <div className="terminal-header-bar">
              <span><i className="fa-solid fa-map-location-dot"></i> Terminal 1 - Live OpenStreetMap</span>
              <span className="live-status"><i className="fa-solid fa-circle-dot"></i> Connected</span>
            </div>
            
            <div className="map-image-container" style={{ height: '450px', width: '100%', position: 'relative' }}>
              <MapContainer 
                center={mapCenter} 
                zoom={16} 
                scrollWheelZoom={true} 
                style={{ height: '100%', width: '100%', borderRadius: '12px' }}
                key={mapCenter.toString()}
              >
                <TileLayer
                  attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={selectedFacility.coords}>
                  <Popup>
                    <strong>{selectedFacility.name}</strong><br />
                    {selectedFacility.location}
                  </Popup>
                </Marker>
              </MapContainer>
            </div>

            <div className="map-active-info-banner" style={{ marginTop: '15px' }}>
              <div className="banner-icon">📍</div>
              <div className="banner-text">
                <h4>{selectedFacility.name}</h4>
                <p><strong>Location:</strong> {selectedFacility.location} | {selectedFacility.details}</p>
              </div>
            </div>
          </div>

          <div className="facilities-sidebar">
            <h3><i className="fa-solid fa-compass"></i> Quick Gate & Facility Finder</h3>
            
            <div 
              className={`facility-card ${selectedFacility.name.includes('Gate B4') ? 'selected-card' : ''}`} 
              onClick={() => handleSelectFacility('Gate B4 - Flight to Dubai', 'Terminal 1, Level 2', 'Boarding on time (EK-982)', [25.2532, 55.3657])}
            >
              <div className="facility-icon gate"><i className="fa-solid fa-plane-departure"></i></div>
              <div className="facility-info">
                <h4>Gate B4</h4>
                <p>Boarding for Dubai (EK-982)</p>
              </div>
              <span className="arrow-icon">➔</span>
            </div>

            <div 
              className={`facility-card ${selectedFacility.name.includes('Lounge') ? 'selected-card' : ''}`} 
              onClick={() => handleSelectFacility('Sky Sapphire Lounge', 'Terminal 1, Near Gate B5', 'Complimentary drinks & Wi-Fi', [25.2545, 55.3670])}
            >
              <div className="facility-icon lounge"><i className="fa-solid fa-couch"></i></div>
              <div className="facility-info">
                <h4>Sky Sapphire Lounge</h4>
                <p>Complimentary drinks & Wi-Fi</p>
              </div>
              <span className="arrow-icon">➔</span>
            </div>

            <div 
              className={`facility-card ${selectedFacility.name.includes('Duty Free') ? 'selected-card' : ''}`} 
              onClick={() => handleSelectFacility('Airport Duty Free & Dining', 'Central Terminal Hub', 'Gourmet meals & retail shops', [25.2520, 55.3640])}
            >
              <div className="facility-icon shop"><i className="fa-solid fa-bag-shopping"></i></div>
              <div className="facility-info">
                <h4>Duty Free & Restaurants</h4>
                <p>Gourmet meals & retail shops</p>
              </div>
              <span className="arrow-icon">➔</span>
            </div>

            <div 
              className={`facility-card ${selectedFacility.name.includes('Baggage') ? 'selected-card' : ''}`} 
              onClick={() => handleSelectFacility('Baggage Claim Carousel 3', 'Arrivals Hall, Ground Floor', 'Luggage drop & arrival tracking', [25.2505, 55.3625])}
            >
              <div className="facility-icon baggage"><i className="fa-solid fa-suitcase-rolling"></i></div>
              <div className="facility-info">
                <h4>Baggage Claim 3</h4>
                <p>Luggage drop & arrival tracking</p>
              </div>
              <span className="arrow-icon">➔</span>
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

      <button className="ai-chat-btn" onClick={() => navigate('/chat')} title="AI Travel Assistant">
        <div className="ai-icon-pulse">
          <i className="fa-solid fa-robot"></i>
        </div>
      </button>
    </div>
  );
}