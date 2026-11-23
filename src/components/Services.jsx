import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../assets/style-services.css';
import atmImage from '../assets/atm.jpg';
import restaurantImage from '../assets/Restaurants.jpg';
import baggage from '../assets/Baggage.jpg';
import coffee from '../assets/Coffee.jpg';
import entertainment from '../assets/Entertainment.jpg';
import meal from '../assets/meal.jpg';

export default function Services() {
    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname;

    const passengerServices = [
        {
            id: 1,
            title: "Search About ATMs",
            description: "Locate automated teller machines and banking services within all terminal buildings.",
            image: atmImage,
            icon: "🏧",
           route: "/atms"
        },
        {
            id: 2,
            title: "Search About Restaurants",
            description: "Explore diverse dining options, fast food, and international cuisine available at the airport.",
            image: restaurantImage,
            icon: "🍽️",
           route: "/dining"
        },
        {
            id: 3,
            title: "Baggage Service",
            description: "Track your luggage status, report lost items, or request premium baggage assistance.",
            image: baggage,
            icon: "🧳",
            route: "/baggage"
        },
        {
            id: 4,
            title: "Search About Coffee",
            description: "Find your favorite coffee shops, cafes, and barista stations near your boarding gate.",
            image: coffee,
            icon: "☕",
            route: "/map?query=coffee"
        },
        {
            id: 5,
            title: "In-Flight Entertainment",
            description: "View the latest movie selection, music playlists, and TV shows available on your upcoming flight.",
            image: entertainment,
            icon: "🎬",
            route: "/entertainment"
        },
        {
            id: 6,
            title: "In-Flight Meal Requests",
            description: "Pre-order specialized dining options, dietary meals, and premium cuisine for your travel.",
            image: meal,
            icon: "🥘",
            route: "/meal-requests"
        }
    ];

    return (
        <div className="app-wrapper">
            {/* الهيدر المشترك بالهوية البصرية الجديدة */}
            <header className="web-header">
                <Link to="/home" className="ac-brand" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
                    <span className="ac-brand-mark" aria-hidden="true" style={{ width: '40px', height: '40px', display: 'grid', placeItems: 'center', border: '2px solid #a3b8e0', borderRadius: '12px', color: '#a3b8e0', fontSize: '20px', fontWeight: '800', background: 'rgba(72, 102, 158, 0.2)' }}>A<span>✈</span></span>
                    <span className="ac-brand-copy" style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
                        <strong style={{ font: '800 16px Manrope, sans-serif', color: '#ffffff' }}>Global Airport <em>Connect</em></strong>
                        <small style={{ marginTop: '3px', color: '#a3b8e0', fontSize: '8px', letterSpacing: '1px', textTransform: 'uppercase' }}>Airport Services Platform</small>
                    </span>
                </Link>
                <nav className="web-nav">
                    <Link to="/home">Home</Link>
                    <Link to="/trips">Trips</Link>
                    <Link to="/wallet">Wallet</Link>
                    <Link to="/services" className={currentPath === '/services' ? 'active' : ''}>Services</Link>
                    <Link to="/map">Map</Link>
                </nav>
                <div className="user-profile" onClick={() => navigate('/profile')}>
                    <span>👤 Profile</span>
                </div>
            </header>

            {/* محتوى صفحة الخدمات */}
            <main className="full-web-container">
                <section className="services-hero">
                    <h1 className="centered-title">Passenger Services</h1>
                    <p className="services-subtitle">Explore exclusive amenities and on-demand services for your journey.</p>
                </section>

                <div className="services-grid">
                    {passengerServices.map((service) => (
                        <div key={service.id} className="service-card">
                            <div className="card-image-wrapper">
                                <img src={service.image} alt={service.title} className="service-card-image" />
                                <div className="card-icon-overlay">{service.icon}</div>
                            </div>
                            <div className="service-card-content">
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                                <button className="explore-service-btn" onClick={() => navigate(service.route)}>
                                    Explore Service <span className="arrow">→</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* الفوتر المشترك بالهوية البصرية الجديدة */}
            <footer className="web-footer-expanded">
                <div className="footer-content">
                    <div className="footer-col">
                        <div className="ac-brand" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                            <span className="ac-brand-mark" aria-hidden="true" style={{ width: '35px', height: '35px', display: 'grid', placeItems: 'center', border: '2px solid #a3b8e0', borderRadius: '10px', color: '#a3b8e0', fontSize: '18px', fontWeight: '800', background: 'rgba(72, 102, 158, 0.2)' }}>A<span>✈</span></span>
                            <span className="ac-brand-copy" style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
                                <strong style={{ font: '800 15px Manrope, sans-serif', color: '#ffffff' }}>Global Airport <em>Connect</em></strong>
                            </span>
                        </div>
                        <p>Providing seamless, high-end travel experiences and smart solutions for global travelers.</p>
                    </div>
                    <div className="footer-col">
                        <h4>Explore Links</h4>
                        <ul>
                            <li><Link to="/home">Home Dashboard</Link></li>
                            <li><Link to="/trips">My Bookings</Link></li>
                            <li><Link to="/services">All Services</Link></li>
                            <li><Link to="/map">Interactive Map</Link></li>
                            <li><Link to="/wallet">Wallet</Link></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Support</h4>
                        <p>24/7 Global Assistance & AI Helpdesk for all airport services.</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© 2026 Global Airport Connect. All rights reserved.</p>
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