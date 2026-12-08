import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../assets/style-firsthome.css';

import banner1 from '../assets/banner1.jpg';
import banner2 from '../assets/banner2.jpg';
import banner3 from '../assets/banner3.jpg';

import travelerImg from '../assets/traveler1.jpg';
import staffImg from '../assets/staff.jpg';

const slides = [
  { image: banner1, alt: 'Airport terminal and aircraft' },
  { image: banner2, alt: 'Airport travel experience' },
  { image: banner3, alt: 'Modern airport services' },
];

const copy = {
  en: {
    nav: ['Home', 'Services', 'How It Works', 'Providers', 'FAQ'],
    guideBtn: 'Guide',
    notificationsBtn: 'Notifications',
    settingsBtn: 'Settings',
    login: 'Login',
    signup: 'Sign Up',
    eyebrow: 'YOUR JOURNEY, CONNECTED',
    hero1: 'All Airport Services.',
    hero2: 'One Connected Experience.',
    heroText:
      'A unified web and mobile platform bringing together passenger services and service providers—flights, interactive airport map, dining, baggage tracking, wallet, and smart assistance.',
    explore: 'Explore Services',
    getStarted: 'Get Started',
    providerCta: 'Service Providers Portal',
    heroNote: 'PASSENGERS & SERVICE PROVIDERS PLATFORM',
    coreEyebrow: 'EVERYTHING YOU NEED FOR YOUR JOURNEY',
    coreTitle1: 'Core Platform',
    coreTitle2: 'Capabilities',
    coreText:
      'From flight search and terminal navigation to food orders, baggage tracking, and digital payments in one place.',
    coreServices: [
      {
        icon: '✈',
        title: 'Flight Tracking',
        desc: 'Search by flight number or destination, view gate and terminal details, and save trips.',
        to: '/flights',
      },
      {
        icon: '🗺',
        title: 'Airport Map',
        desc: 'Explore gates, lounges, dining, prayer rooms, restrooms, info desks, and baggage claim.',
        to: '/map',
      },
      {
        icon: '🍽',
        title: 'Food & Dining',
        desc: 'Browse restaurants, customize items and quantities, place orders, and track preparation status.',
        to: '/dining',
      },
      {
        icon: '🧳',
        title: 'Baggage Tracking',
        desc: 'Link bags to your flight, check stage updates, and submit delayed or missing bag reports.',
        to: '/baggage',
      },
      {
        icon: '💳',
        title: 'Wallet & Payments',
        desc: 'Review order totals, choose test wallet or payment method, and view payment history.',
        to: '/wallet',
      },
      {
        icon: '🤖',
        title: 'Smart Assistant',
        desc: 'Get answers based on curated airport and platform information without guessing live statuses.',
        to: '/chat',
      },
    ],
    rolesEyebrow: 'TWO DEDICATED ROLES',
    rolesTitle1: 'One Platform.',
    rolesTitle2: 'Two Clear Experiences.',
    rolesText:
      'Built around two primary roles: Passengers managing their trip and services, and Service Providers managing their offerings and orders.',
    roles: [
      {
        badge: 'Role 01 • Traveler',
        icon: '🧳',
        title: 'For Passengers',
        description:
          'Manage flights, navigate the airport map, order meals, track baggage, and pay smoothly from one account.',
        points: [
          'Search & save flights with gate and status details',
          'Order food, track baggage stages, and manage wallet payments',
          'Access notifications, smart assistant, and profile settings',
        ],
        cta: 'Start as Passenger',
        link: '/signup?role=traveler',
        image: travelerImg,
      },
      {
        badge: 'Role 02 • Provider',
        icon: '🏪',
        title: 'For Service Providers',
        description:
          'Dedicated workspace for restaurants and authorized baggage service providers to manage services and orders.',
        points: [
          'Manage menu items, prices, availability, and company profile',
          'Receive, accept, prepare, and update incoming order statuses',
          'Handle authorized baggage stage updates or bag reports when enabled',
        ],
        cta: 'Enter Provider Portal',
        link: '/login?role=provider',
        image: staffImg,
      },
    ],
    howEyebrow: 'HOW IT WORKS',
    howTitle1: 'Simple Steps.',
    howTitle2: 'A Smoother Journey.',
    howText: 'Start using Global Airport Connect clearly whether you are traveling or providing airport services.',
    steps: [
      ['01', 'Choose Role & Sign In', 'Sign in or create an account as a Passenger or Service Provider.'],
      ['02', 'Explore & Request Services', 'Search flights, browse the map or menus, track bags, and confirm payment.'],
      ['03', 'Track Updates & Notifications', 'Follow order and baggage status updates and get instant guidance.'],
    ],
    mapEyebrow: 'INTERACTIVE NAVIGATION',
    mapTitle1: 'Your Airport,',
    mapTitle2: 'Easier to Navigate.',
    mapText:
      'Locate departure/arrival gates, restaurants, lounges, restrooms, information counters, and baggage claim areas across the terminal.',
    mapPoints: ['Gates & Terminals', 'Restaurants & Cafés', 'Lounges & Restrooms', 'Baggage Claim & Info'],
    mapCta: 'Open Airport Map',
    providerBannerEyebrow: 'SERVICE PROVIDERS WORKSPACE',
    providerBannerTitle1: 'Manage Services & Orders',
    providerBannerTitle2: 'Without Clutter.',
    providerBannerText:
      'Restaurants and baggage service providers only see and manage their own services, menu availability, orders, and authorized updates.',
    providerBannerCta: 'Provider Sign In',
    faqEyebrow: 'FREQUENTLY ASKED QUESTIONS',
    faqTitle1: 'Quick Answers Before',
    faqTitle2: 'You Start',
    faqs: [
      [
        'Are flight schedules and baggage statuses live or demo data?',
        'In the current project version, flight schedules, baggage stages, and wallet/payment flows use sample/test data unless connected to an official live integration.',
      ],
      [
        'What are the main user roles in the platform?',
        'The platform centers on two main roles: Passengers and Service Providers (such as dining providers and authorized baggage services).',
      ],
      [
        'How does the Smart Assistant help travelers?',
        'It answers questions about airport facilities, navigation, food ordering, baggage tracking, and payments using approved platform information.',
      ],
    ],
    guideModalTitle: 'Platform Guide (Passenger & Service Provider)',
    guideSections: [
      {
        heading: 'Passenger Guide',
        items: [
          'Search flights by flight number or destination and view gate/terminal info.',
          'Use the airport map to find gates, dining, lounges, restrooms, and baggage claim.',
          'Order food, review totals, complete test/electronic payment, and check order history.',
          'Link bags to your flight, track stages, and submit a report if a bag is delayed.',
        ],
      },
      {
        heading: 'Service Provider Guide',
        items: [
          'Sign in to manage your company profile and only your own services/orders.',
          'Food providers update menu items, availability, and order states (New, Accepted, Preparing, Ready, Completed, Cancelled).',
          'Baggage service providers update authorized bag stages or follow up on assigned bag reports.',
        ],
      },
    ],
    notifModalTitle: 'Notifications Center',
    notifItems: [
      { title: 'Food Order #1042', body: 'Order status updated to: Preparing.', time: 'Just now' },
      { title: 'Baggage Tag #BG-8821', body: 'Sample stage update: Loaded onto flight.', time: '14m ago' },
      { title: 'Test Payment', body: 'Payment reference #PAY-309 recorded successfully.', time: '1h ago' },
    ],
    settingsModalTitle: 'Preferences & Account Settings',
    settingsNote: 'Adjust your display language and notification preferences for this session.',
    notifToggleLabel: 'In-app order & baggage status alerts',
    openProfileLink: 'Go to Profile & Account',
    logoutBtn: 'Sign Out',
    closeBtn: 'Close',
    quick: 'Quick Links',
    get: 'Get Started',
    contact: 'Contact',
    footerText: 'Connecting passengers and airport service providers in one clear digital experience.',
    create: 'Create an Account',
    assistant: 'Smart Assistant',
    copyright: 'All rights reserved.',
    footerLine: 'Global Airport Connect — Passengers & Service Providers.',
  },
  ar: {
    nav: ['الرئيسية', 'الخدمات', 'كيف تعمل المنصة', 'مزوّدو الخدمات', 'الأسئلة الشائعة'],
    guideBtn: 'المرشد',
    notificationsBtn: 'الإشعارات',
    settingsBtn: 'الإعدادات',
    login: 'تسجيل الدخول',
    signup: 'إنشاء حساب',
    eyebrow: 'رحلتك... أصبحت أكثر ترابطاً',
    hero1: 'جميع خدمات المطار.',
    hero2: 'في تجربة واحدة متكاملة.',
    heroText:
      'منصة ويب وموبايل تجمع خدمات المطار للمسافرين ومزوّدي الخدمات في مكان واحد: الرحلات، خريطة المطار، خدمات الطعام، متابعة الأمتعة، المحفظة والدفع، والمساعد الذكي.',
    explore: 'استكشف الخدمات',
    getStarted: 'ابدأ الآن',
    providerCta: 'بوابة مزوّدي الخدمات',
    heroNote: 'منصة المسافرين ومزوّدي الخدمات',
    coreEyebrow: 'كل ما تحتاجه خلال رحلتك',
    coreTitle1: 'الخدمات والوظائف',
    coreTitle2: 'الأساسية للمنصة',
    coreText:
      'من البحث عن الرحلات والتنقل داخل المطار إلى طلب الطعام، متابعة الأمتعة، والدفع ضمن تجربة واضحة ومنظمة.',
    coreServices: [
      {
        icon: '✈',
        title: 'الرحلات',
        desc: 'البحث برقم الرحلة أو الوجهة، عرض الصالة والبوابة والحالة، وحفظ الرحلات للمتابعة.',
        to: '/flights',
      },
      {
        icon: '🗺',
        title: 'خريطة المطار',
        desc: 'استعراض البوابات والصالات والمطاعم والمصليات ودورات المياه والاستعلامات ونقاط الأمتعة.',
        to: '/map',
      },
      {
        icon: '🍽',
        title: 'خدمات الطعام',
        desc: 'تصفح المطاعم والقوائم والأسعار، اختيار الأصناف والكميات، وإرسال الطلب ومتابعة حالته.',
        to: '/dining',
      },
      {
        icon: '🧳',
        title: 'متابعة الأمتعة',
        desc: 'ربط الحقيبة بالرحلة، متابعة مراحل حالتها، وإرسال بلاغ عن حقيبة متأخرة برقم متابعة.',
        to: '/baggage',
      },
      {
        icon: '💳',
        title: 'المحفظة والدفع',
        desc: 'عرض قيمة الطلب قبل التأكيد، اختيار وسيلة الدفع أو المحفظة التجريبية، واستعراض السجل.',
        to: '/wallet',
      },
      {
        icon: '🤖',
        title: 'المساعد الذكي',
        desc: 'إجابات حول خدمات المطار والمنصة بالاعتماد على معلومات محددة دون تخمين الحالات الآنية.',
        to: '/chat',
      },
    ],
    rolesEyebrow: 'دوران أساسيان في النظام',
    rolesTitle1: 'منصة واحدة.',
    rolesTitle2: 'دوران واضحان.',
    rolesText:
      'تعتمد المنصة على قسمين رئيسيين: المسافر لإدارة رحلته وخدماته، ومزوّدو الخدمات لإدارة خدماتهم وطلباتهم الخاصة.',
    roles: [
      {
        badge: 'الدور الأول • المسافر',
        icon: '🧳',
        title: 'قسم المسافر',
        description:
          'متابعة الرحلات، استخدام خريطة المطار، طلب الطعام، متابعة الأمتعة، والدفع مع الإشعارات والمساعد الذكي.',
        points: [
          'البحث عن الرحلات وحفظها وعرض البوابة والحالة',
          'طلب الطعام، متابعة الأمتعة، والدفع واستعراض السجل',
          'الوصول للإشعارات، المساعد الذكي، والملف الشخصي والإعدادات',
        ],
        cta: 'ابدأ كمسافر',
        link: '/signup?role=traveler',
        image: travelerImg,
      },
      {
        badge: 'الدور الثاني • مزوّدو الخدمات',
        icon: '🏪',
        title: 'قسم مزوّدي الخدمات',
        description:
          'مساحة مخصصة لمزوّدي الخدمات مثل المطاعم وجهات خدمات الأمتعة لإدارة خدماتهم وطلباتهم فقط.',
        points: [
          'إدارة ملف الشركة، الخدمات، أو أصناف الطعام وأسعارها وتوفرها',
          'استقبال طلبات المسافرين وقبولها وتحديث حالتها حتى الاكتمال',
          'تحديث مراحل أو بلاغات الأمتعة المخوّلة عند اعتماد هذا الدور',
        ],
        cta: 'دخول مزوّدي الخدمات',
        link: '/login?role=provider',
        image: staffImg,
      },
    ],
    howEyebrow: 'كيف تعمل المنصة',
    howTitle1: 'خطوات بسيطة',
    howTitle2: 'لتجربة أوضح',
    howText: 'ابدأ استخدام Global Airport Connect بخطوات مباشرة سواء كنت مسافراً أو مزوّد خدمة.',
    steps: [
      ['01', 'اختر دورك وسجّل الدخول', 'ادخل إلى حسابك كمسافر أو كمزوّد خدمة لإدارة مهامك.'],
      ['02', 'استعرض الخدمات واطلب', 'ابحث عن رحلتك أو افتح الخريطة أو اطلب وجبتك وتابع أمتعتك.'],
      ['03', 'تابع الحالة والإشعارات', 'راقب تحديثات الطلبات والأمتعة والمدفوعات أولاً بأول.'],
    ],
    mapEyebrow: 'خريطة المطار التفاعلية',
    mapTitle1: 'تنقلك داخل المطار',
    mapTitle2: 'أسهل وأوضح.',
    mapText:
      'اعثر بسهولة على البوابات، المطاعم، الصالات، المصليات، دورات المياه، الاستعلامات، ونقاط استلام الأمتعة (نموذج توضيحي للمطار).',
    mapPoints: ['البوابات والصالات', 'المطاعم والمقاهي', 'المصليات ودورات المياه', 'الاستعلامات واستلام الأمتعة'],
    mapCta: 'استكشاف خريطة المطار',
    providerBannerEyebrow: 'بوابة مزوّدي الخدمات',
    providerBannerTitle1: 'أدر خدماتك وطلباتك',
    providerBannerTitle2: 'بكل وضوح وخصوصية.',
    providerBannerText:
      'يستطيع كل مزوّد خدمة—مثل المطاعم أو جهات خدمات الأمتعة—إدارة خدماته وقوائمه وتحديث حالات طلباته الخاصة دون غيرها.',
    providerBannerCta: 'تسجيل دخول المزوّد',
    faqEyebrow: 'الأسئلة الشائعة',
    faqTitle1: 'إجابات سريعة قبل',
    faqTitle2: 'البدء',
    faqs: [
      [
        'هل بيانات الرحلات وتتبع الأمتعة والدفع حقيقية أم تجريبية؟',
        'في نطاق النسخة الحالية للمشروع تعتمد بيانات الرحلات، مراحل الأمتعة، والمحفظة/الدفع على بيانات تجريبية ما لم يتوفر تكامل رسمي مع الجهات المعنية.',
      ],
      [
        'ما هي الأقسام الرئيسية المعتمدة في المنصة؟',
        'يضم النظام قسمين أساسيين: قسم المسافر وقسم مزوّدي الخدمات (مثل المطاعم وخدمات الأمتعة).',
      ],
      [
        'كيف يساعدني المساعد الذكي داخل المنصة؟',
        'يجيب عن الأسئلة المتعلقة بالمطار وخدماته وكيفية الطلب أو المتابعة بالاعتماد على المعلومات المعتمدة دون تخمين الحالات الحية.',
      ],
    ],
    guideModalTitle: 'المرشد التعريفي للمنصة',
    guideSections: [
      {
        heading: 'دليل المسافر',
        items: [
          'ابحث عن رحلتك برقم الرحلة أو الوجهة وتعرّف على البوابة والصالة والحالة.',
          'استخدم خريطة المطار للوصول إلى البوابات، المطاعم، المصليات، دورات المياه، ونقاط الأمتعة.',
          'اطلب الطعام، راجع ملخص المبلغ، أتمّ الدفع التجريبي/الإلكتروني، وتابع طلباتك ومدفوعاتك.',
          'أضف حقيبتك واربطها برحلتك لمتابعة مراحلها أو إرسال بلاغ عند التأخر.',
        ],
      },
      {
        heading: 'دليل مزوّدي الخدمات',
        items: [
          'سجّل الدخول إلى حساب الشركة لإدارة خدماتك وطلباتك الخاصة فقط.',
          'مزوّدو الطعام يديرون الأصناف والأسعار والتوفر ويحدّثون حالات الطلبات حتى الاكتمال.',
          'مزوّدو خدمات الأمتعة يحدّثون المراحل أو البلاغات المخوّلة لهم ضمن النطاق المتفق عليه.',
        ],
      },
    ],
    notifModalTitle: 'مركز الإشعارات',
    notifItems: [
      { title: 'طلب الطعام #1042', body: 'تم تحديث حالة الطلب إلى: قيد التحضير.', time: 'الآن' },
      { title: 'الحقيبة #BG-8821', body: 'تحديث تجريبي: تم تحميل الحقيبة على الرحلة.', time: 'منذ 14 دقيقة' },
      { title: 'عملية الدفع التجريبية', body: 'تم تسجيل العملية المرجعية #PAY-309 بنجاح.', time: 'منذ ساعة' },
    ],
    settingsModalTitle: 'الإعدادات والتفضيلات',
    settingsNote: 'تحكم بلغة الواجهة وتفضيلات التنبيهات وحسابك من هنا.',
    notifToggleLabel: 'تفعيل تنبيهات حالة الطلبات والأمتعة داخل النظام',
    openProfileLink: 'الانتقال إلى الملف الشخصي',
    logoutBtn: 'تسجيل الخروج',
    closeBtn: 'إغلاق',
    quick: 'روابط سريعة',
    get: 'ابدأ الآن',
    contact: 'تواصل معنا',
    footerText: 'منصة تجمع المسافرين ومزوّدي الخدمات في تجربة مطار واضحة ومنظمة.',
    create: 'إنشاء حساب',
    assistant: 'المساعد الذكي',
    copyright: 'جميع الحقوق محفوظة.',
    footerLine: 'Global Airport Connect — المسافر ومزوّدو الخدمات.',
  },
};

const stepIcons = ['👤', '🧭', '🔔'];

export default function FirstHome() {
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState(() => localStorage.getItem('airport-connect-lang') || 'ar');
  const [activeModal, setActiveModal] = useState(null); // 'guide' | 'notifications' | 'settings' | null
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);

  const t = copy[lang];
  const isAr = lang === 'ar';

  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((v) => (v + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  const changeLang = (nextLang) => {
    const target = nextLang || (isAr ? 'en' : 'ar');
    setLang(target);
    localStorage.setItem('airport-connect-lang', target);
    setMenuOpen(false);
  };

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLogout = () => {
    setActiveModal(null);
    navigate('/login');
  };

  return (
    <div className={`ac-landing ${isAr ? 'ac-ar' : 'ac-en'}`} dir={isAr ? 'rtl' : 'ltr'} lang={lang}>
      <header className="ac-header">
        <Link to="/" className="ac-brand" aria-label="Global Airport Connect home">
          <span className="ac-brand-mark" aria-hidden="true">
            A<span>✈</span>
          </span>
          <span className="ac-brand-copy">
            <strong>
              Global Airport <em>Connect</em>
            </strong>
            <small>{isAr ? 'منظومة خدمات المطار' : 'Airport Services Platform'}</small>
          </span>
        </Link>

        <button
          className="ac-menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          ☰
        </button>

        <nav className={`ac-nav ${menuOpen ? 'is-open' : ''}`}>
          <a className="is-active" href="#top" onClick={() => setMenuOpen(false)}>
            {t.nav[0]}
          </a>
          <button type="button" onClick={() => scrollTo('services')}>
            {t.nav[1]}
          </button>
          <button type="button" onClick={() => scrollTo('how-it-works')}>
            {t.nav[2]}
          </button>
          <button type="button" onClick={() => scrollTo('providers')}>
            {t.nav[3]}
          </button>
          <button type="button" onClick={() => scrollTo('faq')}>
            {t.nav[4]}
          </button>
        </nav>

        <div className="ac-header-actions">
          <button
            type="button"
            className="ac-icon-btn"
            onClick={() => setActiveModal('guide')}
            title={t.guideBtn}
          >
            <span>🧭</span>
            <small>{t.guideBtn}</small>
          </button>

          <button
            type="button"
            className="ac-icon-btn ac-notif-btn"
            onClick={() => setActiveModal('notifications')}
            title={t.notificationsBtn}
          >
            <span>🔔</span>
            <small>{t.notificationsBtn}</small>
            {alertsEnabled && <i className="ac-dot-badge" aria-hidden="true">3</i>}
          </button>

          <button
            type="button"
            className="ac-icon-btn"
            onClick={() => setActiveModal('settings')}
            title={t.settingsBtn}
          >
            <span>⚙</span>
            <small>{t.settingsBtn}</small>
          </button>

         
          <Link to="/login" className="ac-btn ac-btn-outline">
            {t.login}
          </Link>
          <Link to="/signup" className="ac-btn ac-btn-primary">
            {t.signup}
          </Link>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="ac-hero">
          <div className="ac-hero-slides">
            {slides.map((slide, i) => (
              <img
                key={slide.alt}
                src={slide.image}
                alt={slide.alt}
                className={`ac-hero-slide ${activeSlide === i ? 'is-visible' : ''}`}
              />
            ))}
          </div>
          <div className="ac-hero-overlay" />
          <div className="ac-hero-content">
            <span className="ac-eyebrow">{t.eyebrow}</span>
            <h1>
              {t.hero1}
              <br />
              <span>{t.hero2}</span>
            </h1>
            <p>{t.heroText}</p>
            <div className="ac-hero-actions">
              <button type="button" className="ac-btn ac-btn-gold" onClick={() => scrollTo('services')}>
                {t.explore} <span>→</span>
              </button>
              <Link to="/signup?role=traveler" className="ac-btn ac-btn-glass">
                {t.getStarted}
              </Link>
              <Link to="/login?role=provider" className="ac-btn ac-btn-outline">
                {t.providerCta}
              </Link>
            </div>
          </div>

          <div className="ac-slide-dots">
            {slides.map((slide, i) => (
              <button
                key={slide.alt}
                type="button"
                aria-label={`Slide ${i + 1}`}
                aria-current={activeSlide === i ? 'true' : undefined}
                className={activeSlide === i ? 'is-active' : ''}
                onClick={() => setActiveSlide(i)}
              />
            ))}
          </div>
          <div className="ac-hero-note">
            <span />
            {t.heroNote}
          </div>
        </section>

        {/* Core Platform Services */}
        <section className="ac-section" id="services">
          <div className="ac-section-heading">
            <span className="ac-eyebrow">{t.coreEyebrow}</span>
            <h2>
              {t.coreTitle1} <span>{t.coreTitle2}</span>
            </h2>
            <p>{t.coreText}</p>
          </div>

          <div className="ac-feature-grid">
            {t.coreServices.map((item) => (
              <article className="ac-feature-card" key={item.title}>
                <div className="ac-feature-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <Link to={item.to} className="ac-text-link">
                  {isAr ? 'فتح القسم' : 'Open Section'} <span>→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Two Main Roles: Traveler & Service Providers */}
        <section className="ac-section ac-roles-section" id="roles">
          <div className="ac-section-heading">
            <span className="ac-eyebrow">{t.rolesEyebrow}</span>
            <h2>
              {t.rolesTitle1} <span>{t.rolesTitle2}</span>
            </h2>
            <p>{t.rolesText}</p>
          </div>

          <div className="ac-role-grid two-cols">
            {t.roles.map((role) => (
              <article
  className="ac-role-card"
  key={role.title}
  style={{
    backgroundImage: `url(${role.image})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
>
  <div className="ac-role-card-scrim" />
  <div className="ac-role-card-inner">
    <div>
      <div className="ac-role-card-top">
        <span className="ac-role-icon">{role.icon}</span>
        <span className="ac-role-badge">{role.badge}</span>
      </div>
      <h3>{role.title}</h3>
    </div>

    <div className="ac-role-card-details">
      <p>{role.description}</p>
      <ul>
        {role.points.map((point) => (
          <li key={point}>
            <span>✓</span>
            {point}
          </li>
        ))}
      </ul>
      <button type="button" className="ac-btn ac-btn-primary" onClick={() => navigate(role.link)}>
        {role.cta} <span>→</span>
      </button>
    </div>
  </div>
</article>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="ac-section ac-how" id="how-it-works">
          <div className="ac-section-heading">
            <span className="ac-eyebrow">{t.howEyebrow}</span>
            <h2>
              {t.howTitle1} <span>{t.howTitle2}</span>
            </h2>
            <p>{t.howText}</p>
          </div>
          <div className="ac-steps">
            {t.steps.map((step, i) => (
              <React.Fragment key={step[1]}>
                <div className="ac-step">
                  <span className="ac-step-number">{step[0]}</span>
                  <span className="ac-step-icon">{stepIcons[i]}</span>
                  <h3>{step[1]}</h3>
                  <p>{step[2]}</p>
                </div>
                {i < 2 && <span className="ac-step-connector">⟶</span>}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* Interactive Airport Map Showcase */}
        <section className="ac-section" id="map-preview">
          <div className="ac-map-showcase">
            <div className="ac-map-copy">
              <span className="ac-eyebrow">{t.mapEyebrow}</span>
              <h2>
                {t.mapTitle1} <span>{t.mapTitle2}</span>
              </h2>
              <p>{t.mapText}</p>
              <div className="ac-map-tags">
                {t.mapPoints.map((pt) => (
                  <span key={pt} className="ac-tag-chip">
                    • {pt}
                  </span>
                ))}
              </div>
              <button type="button" className="ac-btn ac-btn-primary" onClick={() => navigate('/map')}>
                {t.mapCta} <span>→</span>
              </button>
            </div>

            <div className="ac-map-visual" aria-hidden="true">
              <div className="ac-map-box">
                <div className="ac-map-pin pin-1">✈ {isAr ? 'البوابات' : 'Gates'}</div>
                <div className="ac-map-pin pin-2">🍽 {isAr ? 'المطاعم' : 'Dining'}</div>
                <div className="ac-map-pin pin-3">🧳 {isAr ? 'الأمتعة' : 'Baggage'}</div>
                <div className="ac-map-pin pin-4">ℹ {isAr ? 'الاستعلامات' : 'Info'}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Providers Highlight Banner */}
        <section className="ac-provider-banner" id="providers">
          <div className="ac-provider-banner-copy">
            <span className="ac-eyebrow">{t.providerBannerEyebrow}</span>
            <h2>
              {t.providerBannerTitle1} <span>{t.providerBannerTitle2}</span>
            </h2>
            <p>{t.providerBannerText}</p>
            <div className="ac-hero-actions">
              <Link to="/login?role=provider" className="ac-btn ac-btn-primary">
                {t.providerBannerCta} <span>→</span>
              </Link>
              <button type="button" className="ac-btn ac-btn-glass" onClick={() => setActiveModal('guide')}>
                {t.guideBtn}
              </button>
            </div>
          </div>
          <div className="ac-provider-highlights">
            <div className="ac-mini-stat">
              <strong>{isAr ? 'المطاعم ومزوّدو الطعام' : 'Food Providers'}</strong>
              <span>{isAr ? 'إدارة الأصناف والتوفر وحالات الطلبات' : 'Menu stock, pricing & order status'}</span>
            </div>
            <div className="ac-mini-stat">
              <strong>{isAr ? 'خدمات الأمتعة' : 'Baggage Services'}</strong>
              <span>{isAr ? 'تحديث الحالات والبلاغات المخوّلة' : 'Authorized stage & report updates'}</span>
            </div>
          </div>
        </section>

        {/* Smart Assistant Banner */}
        <section className="ac-ai-banner" id="assistant">
          <div className="ac-ai-art" aria-hidden="true">
            <div className="ac-ai-orbit">✦</div>
            <div className="ac-ai-robot">🤖</div>
            <span className="ac-ai-bubble">
              {isAr ? 'كيف أجد بوابتي أو أتابع حقيبتي؟' : 'How do I find my gate or bag?'}
            </span>
          </div>
          <div className="ac-ai-copy">
            <span className="ac-eyebrow">{isAr ? 'المساعد الذكي' : 'SMART ASSISTANT'}</span>
            <h2>
              {isAr ? 'مساعدك الذكي، ' : 'Your Smart Assistant, '}
              <span>{isAr ? 'بإجابات واضحة وموثوقة.' : 'Clear & Reliable Answers.'}</span>
            </h2>
            <p>
              {isAr
                ? 'يساعدك في الوصول إلى معلومات المطار والخدمات وكيفية الطلب أو المتابعة اعتماداً على المعلومات المتوفرة دون تخمين الحالات الآنية.'
                : 'Helps you find airport info, services, and how to order or track using approved information without guessing live states.'}
            </p>
            <button className="ac-btn ac-btn-primary" type="button" onClick={() => navigate('/chat')}>
              {isAr ? 'افتح المساعد الذكي' : 'Open Smart Assistant'} <span>→</span>
            </button>
          </div>
        </section>

        {/* FAQ */}
        <section className="ac-section ac-faq-section" id="faq">
          <div className="ac-section-heading">
            <span className="ac-eyebrow">{t.faqEyebrow}</span>
            <h2>
              {t.faqTitle1} <span>{t.faqTitle2}</span>
            </h2>
          </div>

          <div className="ac-faq-list">
            {t.faqs.map(([q, a], idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className={`ac-faq-item ${isOpen ? 'is-open' : ''}`} key={q}>
                  <button
                    type="button"
                    className="ac-faq-question"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{q}</span>
                    <span>{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className="ac-faq-answer">{a}</p>}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="ac-footer">
        <div className="ac-footer-main">
          <div className="ac-footer-brand">
            <Link to="/" className="ac-brand ac-brand-footer">
              <span className="ac-brand-mark">
                A<span>✈</span>
              </span>
              <span className="ac-brand-copy">
                <strong>
                  Global Airport <em>Connect</em>
                </strong>
                <small>{isAr ? 'منظومة خدمات المطار' : 'Airport Services Platform'}</small>
              </span>
            </Link>
            <p>{t.footerText}</p>
          </div>

          <div className="ac-footer-col">
            <h4>{t.quick}</h4>
            <a href="#top">{t.nav[0]}</a>
            <a href="#services">{t.nav[1]}</a>
            <a href="#how-it-works">{t.nav[2]}</a>
            <a href="#providers">{t.nav[3]}</a>
            <a href="#faq">{t.nav[4]}</a>
          </div>

          <div className="ac-footer-col">
            <h4>{t.get}</h4>
            <Link to="/login">{t.login}</Link>
            <Link to="/signup">{t.create}</Link>
            <Link to="/chat">{t.assistant}</Link>
          </div>

          <div className="ac-footer-col">
            <h4>{t.contact}</h4>
            <a href="mailto:support@airportconnect.com">support@airportconnect.com</a>
            <span>Global Airport Connect</span>
          </div>
        </div>

        <div className="ac-footer-bottom">
          <span>
            © {new Date().getFullYear()} Global Airport Connect. {t.copyright}
          </span>
          <span>{t.footerLine}</span>
        </div>
      </footer>

      {/* Modals for Guide, Notifications, and Settings */}
      {activeModal && (
        <div className="ac-modal-backdrop" role="dialog" aria-modal="true" onClick={() => setActiveModal(null)}>
          <div className="ac-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="ac-modal-head">
              <h3>
                {activeModal === 'guide' && t.guideModalTitle}
                {activeModal === 'notifications' && t.notifModalTitle}
                {activeModal === 'settings' && t.settingsModalTitle}
              </h3>
              <button type="button" className="ac-modal-close" onClick={() => setActiveModal(null)}>
                ✕
              </button>
            </div>

            {activeModal === 'guide' && (
              <div className="ac-modal-body">
                {t.guideSections.map((sec) => (
                  <div className="ac-guide-block" key={sec.heading}>
                    <h4>{sec.heading}</h4>
                    <ul>
                      {sec.items.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {activeModal === 'notifications' && (
              <div className="ac-modal-body">
                {t.notifItems.map((n) => (
                  <div className="ac-notif-item" key={n.title}>
                    <div>
                      <strong>{n.title}</strong>
                      <p>{n.body}</p>
                    </div>
                    <span>{n.time}</span>
                  </div>
                ))}
                <div className="ac-modal-actions">
                  <Link to="/notifications" className="ac-btn ac-btn-primary" onClick={() => setActiveModal(null)}>
                    {isAr ? 'عرض جميع الإشعارات' : 'View All Notifications'}
                  </Link>
                </div>
              </div>
            )}

            {activeModal === 'settings' && (
              <div className="ac-modal-body">
                <p className="ac-modal-note">{t.settingsNote}</p>
                <div className="ac-setting-row">
                  <span>{isAr ? 'لغة الواجهة / Language' : 'Language'}</span>
                  <div className="ac-lang-pair">
                    <button
                      type="button"
                      className={`ac-chip-btn ${lang === 'ar' ? 'is-selected' : ''}`}
                      onClick={() => changeLang('ar')}
                    >
                      العربية
                    </button>
                    <button
                      type="button"
                      className={`ac-chip-btn ${lang === 'en' ? 'is-selected' : ''}`}
                      onClick={() => changeLang('en')}
                    >
                      English
                    </button>
                  </div>
                </div>

                <label className="ac-setting-toggle">
                  <input
                    type="checkbox"
                    checked={alertsEnabled}
                    onChange={(e) => setAlertsEnabled(e.target.checked)}
                  />
                  <span>{t.notifToggleLabel}</span>
                </label>

                <div className="ac-modal-actions">
                  <Link to="/profile" className="ac-btn ac-btn-outline" onClick={() => setActiveModal(null)}>
                    {t.openProfileLink}
                  </Link>
                  <button type="button" className="ac-btn ac-btn-primary" onClick={handleLogout}>
                    {t.logoutBtn}
                  </button>
                </div>
              </div>
            )}

            <div className="ac-modal-foot">
              <button type="button" className="ac-btn ac-btn-glass" onClick={() => setActiveModal(null)}>
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}