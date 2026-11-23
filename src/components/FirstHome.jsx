import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../assets/style-firsthome.css';

import banner1 from '../assets/banner1.jpg';
import banner2 from '../assets/banner2.jpg';
import banner3 from '../assets/banner3.jpg';

import travelerImg from '../assets/traveler1.jpg';
import staffImg from '../assets/staff.jpg';
import fuelImg from '../assets/fuel.jpg';

const slides = [
  { image: banner1, alt: 'Airport terminal and aircraft' },
  { image: banner2, alt: 'Airport travel experience' },
  { image: banner3, alt: 'Modern airport services' },
];

const copy = {
  en: {
    nav: ['Home', 'Services', 'How It Works', 'About Us', 'Contact Us'],
    login: 'Login', signup: 'Sign Up',
    eyebrow: 'YOUR JOURNEY, CONNECTED',
    hero1: 'All Airport Services.', hero2: 'One Connected Experience.',
    heroText: 'A smart platform connecting passengers, fuel stations, and insurance companies for a smoother and more convenient airport experience.',
    explore: 'Explore Services', getStarted: 'Get Started',
    heroNote: 'SMART AIRPORT SERVICES PLATFORM',
    servicesEyebrow: 'OUR SERVICES',
    servicesTitle1: 'One Platform.', servicesTitle2: 'Three Dedicated Experiences.',
    servicesText: 'Whether you are traveling or providing airport-related services, Global Airport Connect brings your experience together.',
    roles: [
      { title: 'For Passengers', description: 'Make every journey smoother with your travel information and airport services in one place.', points: ['View your trips and flight details', 'Explore airport services', 'Find maps and gate information'], link: '/signup?role=traveler', image: travelerImg },
      { title: 'For Fuel Stations', description: 'Connect your fuel station with the airport services network through a dedicated business portal.', points: ['Create your station profile', 'Present your services', 'Connect with the platform'], link: '/login?role=fuel', image: fuelImg },
      { title: 'For Insurance Companies', description: 'Give travelers a convenient way to discover your insurance services and coverage options.', points: ['Create your company profile', 'Present insurance packages', 'Reach potential travelers'], link: '/signup?role=insurance', image: staffImg }
    ],
    start: 'Get Started',
    howEyebrow: 'HOW IT WORKS', howTitle1: 'A Simple Way to', howTitle2: 'Get Connected',
    howText: 'Get started with Global Airport Connect in three simple steps.',
    steps: [
      ['Create an Account', 'Choose the account type that matches your role.'],
      ['Explore the Platform', 'Discover the tools and information available to you.'],
      ['Enjoy a Better Experience', 'Stay connected through a convenient digital experience.']
    ],
    aiEyebrow: 'AIRPORT CONNECT AI', aiTitle1: 'Your Smart Assistant,', aiTitle2: 'Always Within Reach.',
    aiText: 'Have a question about the platform? Our AI assistant is designed to help guide you to the right information and services.',
    aiButton: 'Discover AI Assistant',
    whyEyebrow: 'WHY GLOBAL AIRPORT CONNECT', whyTitle1: 'Designed Around', whyTitle2: 'Your Journey',
    benefits: [
      ['Easy Access', 'Useful information in one place.'],
      ['Save Time', 'A more convenient digital experience.'],
      ['Connected Network', 'Bringing different airport roles together.'],
      ['Simple Experience', 'Clear and accessible platform design.'],
      ['Smart Assistance', 'AI-powered guidance when you need it.']
    ],
    quick: 'Quick Links', get: 'Get Started', contact: 'Contact',
    footerText: 'Your connected companion for a smoother airport experience.',
    create: 'Create an Account', assistant: 'AI Assistant',
    copyright: 'All rights reserved.', footerLine: 'Connecting airport services, seamlessly.'
  },
  ar: {
    nav: ['الرئيسية', 'الخدمات', 'كيف تعمل المنصة', 'من نحن', 'تواصل معنا'],
    login: 'تسجيل الدخول', signup: 'إنشاء حساب',
    eyebrow: 'رحلتك... أصبحت أكثر ترابطاً',
    hero1: 'جميع خدمات المطار.', hero2: 'في تجربة واحدة متكاملة.',
    heroText: 'منصة ذكية تربط المسافرين ومحطات الوقود وشركات التأمين لتمنحك تجربة مطار أسهل وأكثر راحة.',
    explore: 'استكشف الخدمات', getStarted: 'ابدأ الآن',
    heroNote: 'منصة ذكية لخدمات المطارات',
    servicesEyebrow: 'خدماتنا',
    servicesTitle1: 'منصة واحدة.', servicesTitle2: 'ثلاث تجارب متخصصة.',
    servicesText: 'سواء كنت مسافراً أو تقدم خدمات مرتبطة بالمطار، تجمع Global Airport Connect تجربتك في مكان واحد.',
    roles: [
      { title: 'للمسافرين', description: 'اجعل رحلتك أكثر سهولة مع معلومات السفر وخدمات المطار في مكان واحد.', points: ['عرض الرحلات وتفاصيل الطيران', 'استكشاف خدمات المطار', 'العثور على الخرائط والبوابات'], link: '/signup?role=traveler', image: travelerImg },
      { title: 'لمحطات الوقود', description: 'اربط محطة الوقود بشبكة خدمات المطار من خلال بوابة مخصصة للأعمال.', points: ['إنشاء ملف المحطة', 'عرض الخدمات المتاحة', 'التواصل عبر المنصة'], link: '/login?role=fuel', image: fuelImg },
      { title: 'لشركات التأمين', description: 'امنح المسافرين طريقة سهلة لاكتشاف خدمات التأمين وخيارات التغطية.', points: ['إنشاء ملف الشركة', 'عرض باقات التأمين', 'الوصول إلى المسافرين'], link: '/signup?role=insurance', image: staffImg }
    ],
    start: 'ابدأ الآن',
    howEyebrow: 'كيف تعمل المنصة', howTitle1: 'خطوات بسيطة', howTitle2: 'لتبدأ معنا',
    howText: 'ابدأ باستخدام Global Airport Connect عبر ثلاث خطوات سهلة.',
    steps: [
      ['أنشئ حسابك', 'اختر نوع الحساب الذي يناسب دورك.'],
      ['استكشف المنصة', 'تعرّف على الأدوات والمعلومات المتاحة لك.'],
      ['استمتع بتجربة أفضل', 'ابقَ على اتصال عبر تجربة رقمية سهلة.']
    ],
    aiEyebrow: 'مساعد Global Airport Connect الذكي', aiTitle1: 'مساعدك الذكي،', aiTitle2: 'دائماً بالقرب منك.',
    aiText: 'هل لديك سؤال حول المنصة؟ مساعدنا الذكي يساعدك في الوصول إلى المعلومات والخدمات المناسبة.',
    aiButton: 'اكتشف المساعد الذكي',
    whyEyebrow: 'لماذا Global Airport Connect؟', whyTitle1: 'صُممت لتناسب', whyTitle2: 'رحلتك',
    benefits: [
      ['سهولة الوصول', 'المعلومات المهمة في مكان واحد.'],
      ['توفير الوقت', 'تجربة رقمية أكثر سهولة.'],
      ['شبكة مترابطة', 'ربط مختلف الجهات ضمن منظومة واحدة.'],
      ['تجربة بسيطة', 'تصميم واضح وسهل الاستخدام.'],
      ['مساعدة ذكية', 'إرشاد ذكي عند الحاجة.']
    ],
    quick: 'روابط سريعة', get: 'ابدأ الآن', contact: 'تواصل معنا',
    footerText: 'رفيقك الرقمي لتجربة مطار أكثر سهولة.',
    create: 'إنشاء حساب', assistant: 'المساعد الذكي',
    copyright: 'جميع الحقوق محفوظة.', footerLine: 'نربط خدمات المطار... بسلاسة.'
  }
};

const icons = ['✈', '⛽', '🛡'];
const stepIcons = ['♙', '⌕', '✓'];
const benefitIcons = ['⌁', '◷', '◎', '◇', '✧'];

export default function FirstHome() {
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState(() => localStorage.getItem('airport-connect-lang') || 'en');
  const t = copy[lang];
  const isAr = lang === 'ar';

  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide(v => (v + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  const changeLang = () => {
    const next = isAr ? 'en' : 'ar';
    setLang(next);
    localStorage.setItem('airport-connect-lang', next);
    setMenuOpen(false);
  };

  const scrollTo = id => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={`ac-landing ${isAr ? 'ac-ar' : 'ac-en'}`} dir={isAr ? 'rtl' : 'ltr'} lang={lang}>
      <header className="ac-header">
        <Link to="/" className="ac-brand" aria-label="Global Airport Connect home">
          <span className="ac-brand-mark" aria-hidden="true">A<span>✈</span></span>
          <span className="ac-brand-copy"><strong>Global Airport <em>Connect</em></strong><small>{isAr ? 'منظومة خدمات المطار' : 'Airport Services Platform'}</small></span>
        </Link>
        <button className="ac-menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>☰</button>
        <nav className={`ac-nav ${menuOpen ? 'is-open' : ''}`}>
          <a className="is-active" href="#top" onClick={() => setMenuOpen(false)}>{t.nav[0]}</a>
          <button type="button" onClick={() => scrollTo('services')}>{t.nav[1]}</button>
          <button type="button" onClick={() => scrollTo('how-it-works')}>{t.nav[2]}</button>
          <button type="button" onClick={() => scrollTo('about')}>{t.nav[3]}</button>
          <button type="button" onClick={() => scrollTo('contact')}>{t.nav[4]}</button>
        </nav>
        <div className="ac-header-actions">
          <button type="button" className="ac-lang-switch" onClick={changeLang} aria-label="Switch language">{isAr ? 'EN' : 'عربي'} <span>◎</span></button>
          <Link to="/login" className="ac-btn ac-btn-outline">{t.login}</Link>
          <Link to="/signup" className="ac-btn ac-btn-primary">{t.signup}</Link>
        </div>
      </header>

      <main id="top">
        <section className="ac-hero">
          <div className="ac-hero-slides">
            {slides.map((slide, i) => (
              <img key={slide.alt} src={slide.image} alt={slide.alt} className={`ac-hero-slide ${activeSlide === i ? 'is-visible' : ''}`} />
            ))}
          </div>
          <div className="ac-hero-overlay" />
          <div className="ac-hero-content">
            <span className="ac-eyebrow ac-eyebrow-light">{t.eyebrow}</span>
            <h1>{t.hero1}<br /><span>{t.hero2}</span></h1>
            <p>{t.heroText}</p>
            <div className="ac-hero-actions">
              <button className="ac-btn ac-btn-gold" onClick={() => scrollTo('services')}>{t.explore} <span>→</span></button>
              <Link to="/signup" className="ac-btn ac-btn-glass">{t.getStarted}</Link>
            </div>
          </div>
          <div className="ac-slide-dots">
            {slides.map((slide, i) => (
              <button key={slide.alt} type="button" aria-label={`Slide ${i + 1}`} aria-current={activeSlide === i ? 'true' : undefined} className={activeSlide === i ? 'is-active' : ''} onClick={() => setActiveSlide(i)} />
            ))}
          </div>
          <div className="ac-hero-note"><span />{t.heroNote}</div>
        </section>

        <section className="ac-section ac-services" id="services">
          <div className="ac-section-heading">
            <span className="ac-eyebrow">{t.servicesEyebrow}</span>
            <h2>{t.servicesTitle1} <span>{t.servicesTitle2}</span></h2>
            <p>{t.servicesText}</p>
          </div>
          <div className="ac-role-grid">
            {t.roles.map((role, i) => (
              <article 
                className={`ac-role-card role-${i}`} 
                key={role.title}
                style={{
                  backgroundImage: `url(${role.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  position: 'relative'
                }}
              >
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to bottom, rgba(15, 25, 45, 0.4) 0%, rgba(15, 25, 45, 0.9) 75%)',
                  zIndex: 1
                }} />

                <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div className="ac-role-card-top">
                    <span className="ac-role-icon">{icons[i]}</span>
                    <span className="ac-card-arrow">↗</span>
                  </div>
                  <div>
                    <h3>{role.title}</h3>
                    <p>{role.description}</p>
                    <ul>
                      {role.points.map(point => (
                        <li key={point}><span>✓</span>{point}</li>
                      ))}
                    </ul>
                  </div>
                  <button type="button" className="ac-text-link" onClick={() => navigate(role.link)}>{t.start} <span>→</span></button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="ac-section ac-how" id="how-it-works">
          <div className="ac-section-heading">
            <span className="ac-eyebrow">{t.howEyebrow}</span>
            <h2>{t.howTitle1} <span>{t.howTitle2}</span></h2>
            <p>{t.howText}</p>
          </div>
          <div className="ac-steps">
            {t.steps.map((step, i) => (
              <React.Fragment key={step[0]}>
                <div className="ac-step"><span className="ac-step-number">0{i + 1}</span><span className="ac-step-icon">{stepIcons[i]}</span><h3>{step[0]}</h3><p>{step[1]}</p></div>
                {i < 2 && <span className="ac-step-connector">⟶</span>}
              </React.Fragment>
            ))}
          </div>
        </section>

        <section className="ac-ai-banner" id="about">
          <div className="ac-ai-art" aria-hidden="true"><div className="ac-ai-orbit">✦</div><div className="ac-ai-robot">◉</div><span className="ac-ai-bubble">{isAr ? 'مرحباً! كيف أساعدك؟' : 'Hello! How can I help?'}</span></div>
          <div className="ac-ai-copy"><span className="ac-eyebrow">{t.aiEyebrow}</span><h2>{t.aiTitle1}<br /><span>{t.aiTitle2}</span></h2><p>{t.aiText}</p><button className="ac-btn ac-btn-primary" type="button" onClick={() => navigate('/chat')}>{t.aiButton} <span>→</span></button></div>
          <div className="ac-ai-decoration" aria-hidden="true">✈</div>
        </section>

        <section className="ac-section ac-benefits">
          <div className="ac-section-heading"><span className="ac-eyebrow">{t.whyEyebrow}</span><h2>{t.whyTitle1} <span>{t.whyTitle2}</span></h2></div>
          <div className="ac-benefit-grid">{t.benefits.map((b, i) => <div key={b[0]}><span>{benefitIcons[i]}</span><h3>{b[0]}</h3><p>{b[1]}</p></div>)}</div>
        </section>
      </main>

      <footer className="ac-footer" id="contact">
        <div className="ac-footer-main">
          <div className="ac-footer-brand"><Link to="/" className="ac-brand ac-brand-footer"><span className="ac-brand-mark">A<span>✈</span></span><span className="ac-brand-copy"><strong>Global Airport <em>Connect</em></strong><small>{isAr ? 'منظومة خدمات المطار' : 'Airport Services Platform'}</small></span></Link><p>{t.footerText}</p></div>
          <div className="ac-footer-col"><h4>{t.quick}</h4><a href="#top">{t.nav[0]}</a><a href="#services">{t.nav[1]}</a><a href="#how-it-works">{t.nav[2]}</a><a href="#about">{t.nav[3]}</a></div>
          <div className="ac-footer-col"><h4>{t.get}</h4><Link to="/login">{t.login}</Link><Link to="/signup">{t.create}</Link><Link to="/chat">{t.assistant}</Link></div>
          <div className="ac-footer-col"><h4>{t.contact}</h4><a href="mailto:support@airportconnect.com">support@airportconnect.com</a><span>Global Airport Connect</span></div>
        </div>
        <div className="ac-footer-bottom"><span>© {new Date().getFullYear()} Global Airport Connect. {t.copyright}</span><span>{t.footerLine}</span></div>
      </footer>
    </div>
  );
}