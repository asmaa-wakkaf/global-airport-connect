import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import '../assets/style-home.css';

import banner1 from '../assets/banner1.jpg';
import banner2 from '../assets/banner2.jpg';
import banner3 from '../assets/banner3.jpg';
import destUae from '../assets/destination-uae.jpg';
import destFrance from '../assets/destination-france.jpg';
import destGermany from '../assets/destination-germany.jpg';
import destTurkey from '../assets/banner1.jpg';

const destinations = [
  {
    id: 'uae',
    titleEn: 'Dubai, UAE',
    titleAr: 'دبي، الإمارات',
    descEn: 'Explore modern terminals, dining & smooth connections',
    descAr: 'استكشف الرحلات والخدمات والمطارات بكل سهولة',
    from: 'Damascus (DAM)',
    to: 'Dubai (DXB)',
    image: destUae,
  },
  {
    id: 'france',
    titleEn: 'Paris, France',
    titleAr: 'باريس، فرنسا',
    descEn: 'Experience the city of lights and seamless travel',
    descAr: 'رحلات مباشرة ومتابعة مريحة للرحلة والأمتعة',
    from: 'Damascus (DAM)',
    to: 'Paris (CDG)',
    image: destFrance,
  },
  {
    id: 'germany',
    titleEn: 'Berlin, Germany',
    titleAr: 'برلين، ألمانيا',
    descEn: 'Discover history, culture & connected airport services',
    descAr: 'تصفح مواعيد الرحلات والخدمات المرتبطة بالوجهة',
    from: 'Damascus (DAM)',
    to: 'Berlin (BER)',
    image: destGermany,
  },
  {
    id: 'turkey',
    titleEn: 'Istanbul, Turkey',
    titleAr: 'إسطنبول، تركيا',
    descEn: 'Fast transit hub with full dining and map guidance',
    descAr: 'وجهة ربط سريعة مع خريطة وخدمات متكاملة',
    from: 'Damascus (DAM)',
    to: 'Istanbul (IST)',
    image: destTurkey,
  },
];

const quickHighlights = [
  {
    icon: '🗺',
    titleAr: 'خريطة المطار',
    titleEn: 'Airport Map',
    descAr: 'اعثر على البوابات والمطاعم والصالات والمرافق.',
    descEn: 'Locate gates, dining, lounges & facilities.',
    to: '/map',
  },
  {
    icon: '🍽',
    titleAr: 'خدمات الطعام',
    titleEn: 'Food & Dining',
    descAr: 'تصفح المطاعم وأرسل طلبك وتابع حالته.',
    descEn: 'Browse menus, place orders & track prep.',
    to: '/dining',
  },
  {
    icon: '🧳',
    titleAr: 'متابعة الأمتعة',
    titleEn: 'Baggage Tracking',
    descAr: 'تابع مراحل حقيبتك أو أرسل بلاغاً عند التأخر.',
    descEn: 'Follow bag stages or submit a delay report.',
    to: '/baggage',
  },
  {
    icon: '💳',
    titleAr: 'المحفظة والدفع',
    titleEn: 'Wallet & Payments',
    descAr: 'راجع ملخص الدفع والرصيد التجريبي وسجل العمليات.',
    descEn: 'Check test balance, payment flow & history.',
    to: '/wallet',
  },
];

const copy = {
  en: {
    brandSub: 'Airport Services Platform',
    navTrips: 'Trips',
    navServices: 'Services',
    navWallet: 'Wallet',
    navMap: 'Map',
    profile: 'Profile',
    notifications: 'Notifications',
    settings: 'Settings',
    heroTitle: 'UNFORGETTABLE FLIGHTS, UNMATCHED SERVICES',
    fromLabel: 'From',
    toLabel: 'To Destination',
    searchBtn: 'Search Flights',
    myBookingsBtn: 'My Bookings',
    bookingsSoonMsg: 'My Bookings page is not built yet and will be added in an upcoming step.',
    popularTitle: 'Popular Trips & Destinations',
    bookFlight: 'Book Flight',
    moreTripsBtn: 'Go to All Trips',
    highlightsTitle: 'Quick Airport Services',
    statusBannerTitle: 'Sample Trip & Baggage Tip',
    statusBannerDesc: 'Demo flight and baggage statuses are shown for testing. Open Smart Assistant if you need help.',
    openAssistantBtn: 'Smart Assistant',
    quickLinks: 'Quick Links',
    contactUs: 'Contact Us',
    footerDesc: 'Your platform for flight tracking, airport navigation, dining, baggage updates, and wallet payments.',
    copyright: '© 2026 Global Airport Connect. All rights reserved.',
    notifTitle: 'Notifications',
    notifList: [
      { title: 'Flight & Booking Update', body: 'Your trip details and booking status are ready to review.', time: 'Just now' },
      { title: 'Baggage & Order Alerts', body: 'Sample status notifications for baggage and dining orders.', time: '20m ago' },
    ],
    settingsTitle: 'Settings',
    langLabel: 'Language',
    guideBtn: 'Platform Guide',
    helpSupportBtn: 'Help & Support',
    logoutBtn: 'Logout',
    closeBtn: 'Close',
    guideItems: [
      'Use Trips, Services, Wallet, and Map from the top navigation bar.',
      'Search flights from the main search box or browse popular destinations.',
      'Open Settings anytime for language, guide, help & support, or logout.',
    ],
    helpTitle: 'Help & Support',
    helpItems: [
      'Support Email: support@airportconnect.com',
      'Support Phone: +963 982 635 930',
      'Note: Flight tracking, baggage stages, and payments in this version use sample/test data.',
    ],
  },
  ar: {
    brandSub: 'منظومة خدمات المطار',
    navTrips: 'الرحلات',
    navServices: 'الخدمات',
    navWallet: 'الواليت',
    navMap: 'الخريطة',
    profile: 'الملف الشخصي',
    notifications: 'الإشعارات',
    settings: 'الإعدادات',
    heroTitle: 'رحلات لا تُنسى وخدمات متكاملة',
    fromLabel: 'من',
    toLabel: 'إلى الوجهة',
    searchBtn: 'بحث عن رحلات',
    myBookingsBtn: 'حجوزاتي',
    bookingsSoonMsg: 'واجهة حجوزاتي لم تُصمَّم بعد، وسيتم بناؤها لاحقاً بشكل مستقل عن صفحة الرحلات.',
    popularTitle: 'الرحلات والوجهات الشائعة',
    bookFlight: 'احجز رحلة',
    moreTripsBtn: 'الانتقال إلى صفحة الرحلات',
    highlightsTitle: 'خدمات سريعة داخل المطار',
    statusBannerTitle: 'ملاحظة تجريبية للمسافر',
    statusBannerDesc: 'بيانات الرحلات والأمتعة والدفع في النسخة الحالية تجريبية، ويمكنكِ سؤال المساعد الذكي لأي استفسار.',
    openAssistantBtn: 'المساعد الذكي',
    quickLinks: 'روابط سريعة',
    contactUs: 'تواصل معنا',
    footerDesc: 'منصتك لمتابعة الرحلات وخريطة المطار والخدمات والأمتعة والواليت بوضوح.',
    copyright: '© 2026 Global Airport Connect. جميع الحقوق محفوظة.',
    notifTitle: 'الإشعارات',
    notifList: [
      { title: 'تحديث الرحلات والتنبيهات', body: 'يمكنكِ متابعة تفاصيل الرحلات وتنبيهات الحقيبة والطلبات.', time: 'الآن' },
      { title: 'تنبيهات تجريبية', body: 'إشعارات نموذجية لحالة الأمتعة وطلبات الطعام داخل النظام.', time: 'منذ 20 دقيقة' },
    ],
    settingsTitle: 'الإعدادات',
    langLabel: 'اللغة',
    guideBtn: 'المرشد',
    helpSupportBtn: 'المساعدة والدعم',
    logoutBtn: 'تسجيل الخروج',
    closeBtn: 'إغلاق',
    guideItems: [
      'تنقّلي بين الرحلات، الخدمات، الواليت، والخريطة من الشريط العلوي.',
      'استخدمي صندوق البحث للانتقال إلى صفحة الرحلات أو اختاري من الوجهات الأربع.',
      'من الإعدادات يمكنكِ تغيير اللغة أو فتح المرشد أو المساعدة والدعم أو تسجيل الخروج.',
    ],
    helpTitle: 'المساعدة والدعم',
    helpItems: [
      'البريد الإلكتروني للدعم: support@airportconnect.com',
      'رقم التواصل: +963 982 635 930',
      'تنويه: الرحلات ومراحل الأمتعة والدفع التجريبي تعتمد على بيانات نموذجية في النسخة الحالية.',
    ],
  },
};

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;
  const scrollRef = useRef(null);

  const [lang, setLang] = useState(() => localStorage.getItem('airport-connect-lang') || 'ar');
  const [activeModal, setActiveModal] = useState(null); // 'notifications' | 'settings' | 'guide' | 'help' | null
  const [fromLocation, setFromLocation] = useState('Syria (Damascus)');
  const [toLocation, setToLocation] = useState('United Arab Emirates (Dubai)');
  const [bookingsNotice, setBookingsNotice] = useState('');
  const [reachedEnd, setReachedEnd] = useState(false);

  const t = copy[lang];
  const isAr = lang === 'ar';

  useEffect(() => {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;

    function showSlide(index) {
      slides.forEach((slide) => slide.classList.remove('active-slide'));
      dots.forEach((dot) => dot.classList.remove('active'));

      if (slides[index] && dots[index]) {
        slides[index].classList.add('active-slide');
        dots[index].classList.add('active');
      }
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    }

    const slideInterval = setInterval(nextSlide, 4000);

    const listeners = [];
    dots.forEach((dot, index) => {
      const handler = () => {
        currentIndex = index;
        showSlide(currentIndex);
      };
      dot.addEventListener('click', handler);
      listeners.push({ dot, handler });
    });

    return () => {
      clearInterval(slideInterval);
      listeners.forEach(({ dot, handler }) => dot.removeEventListener('click', handler));
    };
  }, []);

useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const checkScroll = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 12) {
        setReachedEnd(true);
        return;
      }

      const scrolledDistance = Math.abs(el.scrollLeft);
      const remaining = maxScroll - scrolledDistance;
      setReachedEnd(remaining <= 28);
    };

    const rafId = requestAnimationFrame(checkScroll);
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [lang]);

  const changeLang = (nextLang) => {
    setLang(nextLang);
    localStorage.setItem('airport-connect-lang', nextLang);
  };

  const swapLocations = () => {
    setFromLocation(toLocation);
    setToLocation(fromLocation);
  };

  const handleSearchFlights = () => {
    navigate('/trips', {
      state: {
        from: fromLocation,
        to: toLocation,
      },
    });
  };

  const handleMyBookingsClick = () => {
    setBookingsNotice(t.bookingsSoonMsg);
  };

  const goToTripsWithDestination = (dest) => {
    navigate('/trips', {
      state: {
        from: dest.from,
        to: dest.to,
        destination: isAr ? dest.titleAr : dest.titleEn,
      },
    });
  };

  const handleLogout = () => {
    setActiveModal(null);
    navigate('/login');
  };

  return (
    <div
      className={`app-wrapper ${isAr ? 'is-rtl' : 'is-ltr'}`}
      dir={isAr ? 'rtl' : 'ltr'}
      lang={lang}
    >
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
              background: 'rgba(72, 102, 158, 0.2)',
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
                textTransform: 'uppercase',
              }}
            >
              {t.brandSub}
            </small>
          </span>
        </Link>

        <nav className="web-nav">
          <Link to="/trips" className={currentPath === '/trips' ? 'active' : ''}>
            {t.navTrips}
          </Link>
          <Link to="/services" className={currentPath === '/services' ? 'active' : ''}>
            {t.navServices}
          </Link>
          <Link to="/wallet" className={currentPath === '/wallet' ? 'active' : ''}>
            {t.navWallet}
          </Link>
          <Link to="/map" className={currentPath === '/map' ? 'active' : ''}>
            {t.navMap}
          </Link>
        </nav>

        <div className="header-right-actions">
          <button
            type="button"
            className="header-action-btn"
            onClick={() => navigate('/profile')}
          >
            👤 {t.profile}
          </button>
          <button
            type="button"
            className="header-action-btn"
            onClick={() => setActiveModal('notifications')}
          >
            🔔 {t.notifications}
          </button>
          <button
            type="button"
            className="header-action-btn"
            onClick={() => setActiveModal('settings')}
          >
            ⚙ {t.settings}
          </button>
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
            <h1>{t.heroTitle}</h1>
          </div>
        </section>

        <section className="booking-section">
          <div className="search-top-row">
            <button
              type="button"
              className="bookings-trigger-btn"
              onClick={handleMyBookingsClick}
            >
              🎫 {t.myBookingsBtn}
            </button>
          </div>

          {bookingsNotice && (
            <div className="bookings-notice-banner">
              <span>{bookingsNotice}</span>
              <button
                type="button"
                className="notice-dismiss-btn"
                onClick={() => setBookingsNotice('')}
              >
                ✕
              </button>
            </div>
          )}

          <div className="search-card-grid">
            <div className="input-box">
              <label htmlFor="fromLocation">{t.fromLabel}</label>
              <input
                type="text"
                id="fromLocation"
                value={fromLocation}
                onChange={(e) => setFromLocation(e.target.value)}
              />
            </div>

            <div className="swap-btn-container">
              <button
                type="button"
                className="swap-icon-btn"
                onClick={swapLocations}
                title="Swap Locations"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 16V4m0 0L3 8m4-4l4 4m6 4v12m0 0l4-4m-4 4l-4-4" />
                </svg>
              </button>
            </div>

            <div className="input-box">
              <label htmlFor="toLocation">{t.toLabel}</label>
              <input
                type="text"
                id="toLocation"
                value={toLocation}
                onChange={(e) => setToLocation(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="search-flights-btn"
              onClick={handleSearchFlights}
            >
              {t.searchBtn}
            </button>
          </div>
        </section>

        <section className="destinations-section">
          <h2 className="section-title centered-title">{t.popularTitle}</h2>

          <div className="trips-carousel-shell">
            <div
              className="destinations-scroll-container no-scrollbar"
              id="destinationsScroll"
              ref={scrollRef}
            >
              {destinations.map((dest) => (
                <div className="destination-card" key={dest.id}>
                  <img src={dest.image} alt={isAr ? dest.titleAr : dest.titleEn} />
                  <div className="dest-info">
                    <h3>{isAr ? dest.titleAr : dest.titleEn}</h3>
                    <p>{isAr ? dest.descAr : dest.descEn}</p>
                    <button
                      type="button"
                      className="book-dest-btn"
                      onClick={() => goToTripsWithDestination(dest)}
                    >
                      {t.bookFlight}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {reachedEnd && (
              <button
                type="button"
                className="end-trips-arrow-btn"
                onClick={() => navigate('/trips')}
                title={t.moreTripsBtn}
                aria-label={t.moreTripsBtn}
              >
                {isAr ? '←' : '→'}
              </button>
            )}
          </div>
        </section>

        <section className="highlights-section">
          <h2 className="section-title centered-title">{t.highlightsTitle}</h2>
          <div className="highlights-grid">
            {quickHighlights.map((item) => (
              <Link to={item.to} className="highlight-card" key={item.to}>
                <span className="highlight-icon">{item.icon}</span>
                <h3>{isAr ? item.titleAr : item.titleEn}</h3>
                <p>{isAr ? item.descAr : item.descEn}</p>
              </Link>
            ))}
          </div>

          <div className="sample-info-strip">
            <div>
              <strong>{t.statusBannerTitle}</strong>
              <p>{t.statusBannerDesc}</p>
            </div>
            <button
              type="button"
              className="strip-assistant-btn"
              onClick={() => navigate('/chat')}
            >
              🤖 {t.openAssistantBtn}
            </button>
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
                  background: 'rgba(72, 102, 158, 0.2)',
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
            <p>{t.footerDesc}</p>
          </div>
          <div className="footer-col">
            <h4>{t.quickLinks}</h4>
            <ul>
              <li>
                <Link to="/trips">{t.navTrips}</Link>
              </li>
              <li>
                <Link to="/services">{t.navServices}</Link>
              </li>
              <li>
                <Link to="/wallet">{t.navWallet}</Link>
              </li>
              <li>
                <Link to="/map">{t.navMap}</Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{t.contactUs}</h4>
            <p>📧 support@airportconnect.com</p>
            <p>📞 +963 982 635 930</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t.copyright}</p>
        </div>
      </footer>

      <button
        type="button"
        className="ai-chat-btn"
        onClick={() => navigate('/chat')}
        title="AI Travel Assistant"
      >
        <div className="ai-icon-pulse">
          <i className="fa-solid fa-robot"></i>
        </div>
      </button>

      {activeModal && (
        <div className="home-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="home-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="home-modal-head">
              <h3>
                {activeModal === 'notifications' && t.notifTitle}
                {activeModal === 'settings' && t.settingsTitle}
                {activeModal === 'guide' && t.guideBtn}
                {activeModal === 'help' && t.helpTitle}
              </h3>
              <button
                type="button"
                className="home-modal-close"
                onClick={() => setActiveModal(null)}
              >
                ✕
              </button>
            </div>

            {activeModal === 'notifications' && (
              <div className="home-modal-body">
                {t.notifList.map((n) => (
                  <div className="home-notif-item" key={n.title}>
                    <div>
                      <strong>{n.title}</strong>
                      <p>{n.body}</p>
                    </div>
                    <span>{n.time}</span>
                  </div>
                ))}
              </div>
            )}

            {activeModal === 'settings' && (
              <div className="home-modal-body">
                <div className="home-setting-row">
                  <span>{t.langLabel}</span>
                  <div className="home-lang-group">
                    <button
                      type="button"
                      className={`home-chip-btn ${lang === 'ar' ? 'active' : ''}`}
                      onClick={() => changeLang('ar')}
                    >
                      العربية
                    </button>
                    <button
                      type="button"
                      className={`home-chip-btn ${lang === 'en' ? 'active' : ''}`}
                      onClick={() => changeLang('en')}
                    >
                      English
                    </button>
                  </div>
                </div>

                <div className="home-settings-actions">
                  <button
                    type="button"
                    className="home-secondary-btn"
                    onClick={() => setActiveModal('guide')}
                  >
                    🧭 {t.guideBtn}
                  </button>
                  <button
                    type="button"
                    className="home-secondary-btn"
                    onClick={() => setActiveModal('help')}
                  >
                    🛟 {t.helpSupportBtn}
                  </button>
                  <button
                    type="button"
                    className="home-logout-btn"
                    onClick={handleLogout}
                  >
                    🚪 {t.logoutBtn}
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'guide' && (
              <div className="home-modal-body">
                <ul className="home-modal-list">
                  {t.guideItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeModal === 'help' && (
              <div className="home-modal-body">
                <ul className="home-modal-list">
                  {t.helpItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="home-modal-foot">
              <button
                type="button"
                className="home-secondary-btn"
                onClick={() => setActiveModal(null)}
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}