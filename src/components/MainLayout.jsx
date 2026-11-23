import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../assets/style-home.css'; 

export default function MainLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="app-wrapper">
      {/* الهيدر المشترك */}
      <header className="web-header">
        <div className="logo-area">
          <h2>✈️ Global Airport Connect</h2>
        </div>
        <nav className="web-nav">
          <a href="/home" className={currentPath === '/home' ? 'active' : ''}>Home</a>
          <a href="/trips" className={currentPath === '/trips' ? 'active' : ''}>Trips</a>
          <a href="/wallet" className={currentPath === '/wallet' ? 'active' : ''}>Wallet</a>
          <a href="/services" className={currentPath === '/services' ? 'active' : ''}>Services</a>
          <a href="/map" className={currentPath === '/map' ? 'active' : ''}>Maps & Gate</a>
        </nav>
        <div className="user-profile" onClick={() => navigate('/profile')}>
          <span>👤 Traveler Profile </span>
        </div>
      </header>

      {/* محتوى الصفحة المتغير */}
      <main className="full-web-container">
        {children}
      </main>

      {/* الفوتر المشترك */}
      <footer className="web-footer-expanded">
        <div className="footer-content">
          <div className="footer-col">
            <h3>✈️ Global Airport Connect</h3>
            <p>Your premier platform for seamless flight bookings, catering orders, and airport navigation.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/home">Home</a></li>
              <li><a href="/trips">Flight Schedules</a></li>
              <li><a href="/services">Services</a></li> 
              <li><a href="/map">Airport Map</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact Us</h4>
            <p>📧 support@airportsystem.com</p>
            <p>📞 +963 982 635 930</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Airport Management System. All rights reserved.</p>
        </div>
      </footer>

      {/* زر الشات الذكي العائم */}
      <button className="ai-chat-btn" onClick={() => navigate('/chat')} title="AI Travel Assistant">
        <div className="ai-icon-pulse">
          <i className="fa-solid fa-robot"></i>
        </div>
      </button>
    </div>
  );
}