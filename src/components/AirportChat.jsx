import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../assets/style-chat.css';

export default function AirportChat() {
    const [messages, setMessages] = useState([
        {
            sender: 'bot',
            text: 'Hello! 👋 I am your 24/7 Travel & Airport Assistant. Ask me anything about flights, gates, baggage rules, lost items, transit, or meal pre-orders! (مرحباً! أنا مساعد السفر والمطار الذكي، اسألني عن أي شيء يخص الرحلات، الأمتعة، البوابات، أو الترانزيت).'
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const chatMessagesRef = useRef(null);

    useEffect(() => {
        if (chatMessagesRef.current) {
            chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = () => {
        const text = inputValue.trim();
        if (text === '') return;

        setMessages(prev => [...prev, { sender: 'user', text }]);
        setInputValue('');

        setTimeout(() => {
            const botReply = getSmartTravelResponse(text);
            setMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
        }, 600);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    };

    const getSmartTravelResponse = (input) => {
        const text = input.toLowerCase();
        const isArabic = /[\u0600-\u06FF]/.test(input);

        if (text.includes('وجبة') || text.includes('طعام') || text.includes('أكل') || text.includes('مطعم') || text.includes('منيو') || text.includes('meal') || text.includes('food') || text.includes('eat') || text.includes('menu')) {
            return isArabic 
                ? "🍲 **المطاعم والوجبات:** نعم، يتوفر لدينا اليوم وجبات فاخرة ومأكولات متنوعة. يمكنك استعراض القائمة الكاملة والطلب المسبق عبر <a href='meals.html' style='color:#a3b8e0;'>صفحة الطعام والوجبات</a>."
                : "🍲 **Dining & Meals:** Yes, we have gourmet meals available today. You can browse the menu and pre-order directly through our <a href='meals.html' style='color:#a3b8e0;'>Meals & Dining page</a>.";
        }

        if (text.includes('baggage') || text.includes('luggage') || text.includes('أمتعة') || text.includes('حقائب') || text.includes('شنطة') || text.includes('وزن')) {
            return isArabic 
                ? "🧳 **سياسة الأمتعة:** يُسمح بحقيبة مقصورة (7 كغ) وحقيبة شحن (23 كغ). يمكنك تتبع أمتعتك عبر صفحة <a href='/map' style='color:#a3b8e0;'>خريطة المطار</a>."
                : "🧳 **Baggage Policy:** 1 cabin bag (7kg) and 1 checked bag (23kg) are allowed. Track your luggage on the <a href='/map' style='color:#a3b8e0;'>Airport Map page</a>.";
        }

        if (text.includes('gate') || text.includes('terminal') || text.includes('map') || text.includes('بوابة') || text.includes('صالة') || text.includes('خريطة') || text.includes('موقع')) {
            return isArabic
                ? "📍 **دليل البوابات والمحطات:** يمكنك معرفة رقم بوابتك والوصول إليها عبر الخريطة التفاعلية في <a href='/map' style='color:#a3b8e0;'>صفحة خريطة المطار</a>."
                : "📍 **Gates & Terminals:** Find real-time gate navigation on our <a href='/map' style='color:#a3b8e0;'>Airport Map page</a>.";
        }

        if (text.includes('flight') || text.includes('trip') || text.includes('booking') || text.includes('ticket') || text.includes('رحلة') || text.includes('حجز') || text.includes('تذكرة') || text.includes('موعد')) {
            return isArabic
                ? "✈️ **الرحلات والحجوزات:** يمكنك تفقّد جداول الرحلات والوجهات المتاحة من خلال <a href='/trips' style='color:#a3b8e0;'>صفحة الرحلات</a>."
                : "✈️ **Flights & Bookings:** Check flight schedules and destinations on the <a href='/trips' style='color:#a3b8e0;'>Trips Page</a>.";
        }

        if (text.includes('transit') || text.includes('delay') || text.includes('ترانزيت') || text.includes('تأخير')) {
            return isArabic
                ? "⏱️ **الترانزيت وتأخير الرحلات:** صالات كبار الشخصيات متاحة للترانزيت، ويتم إرسال أي تحديث للرحلات بشكل فوري لحسابك."
                : "⏱️ **Transit & Delays:** VIP lounges are available for transit. Flight updates are sent instantly to your profile.";
        }

        return isArabic
            ? "⚠️ أعتذر منكِ، أنا مساعد رقمي مخصص حصرياً للإجابة عن خدمات المطار، الرحلات، البوابات، الأمتعة، وتفاصيل السفر فقط ولا يمكنني الإجابة عن مواضيع أخرى."
            : "⚠️ I apologize, but I am an AI assistant dedicated exclusively to airport services, flights, gates, baggage, and travel queries. I cannot assist with other topics.";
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
                    <Link to="/home">Home</Link>
                    <Link to="/trips">Trips</Link>
                    <Link to="/wallet">Wallet</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/map">Map & Gate</Link>
                </nav>
                <div className="user-profile" onClick={() => window.location.href='/profile'}>
                    <span>👤 Profile</span>
                </div>
            </header>

            {/* المحتوى الرئيسي للشات */}
            <main className="chat-main-container">
                <div className="chat-card">
                    <div className="chat-header">
                        <div className="bot-info">
                            <div className="bot-avatar"><i className="fa-solid fa-robot"></i></div>
                            <div>
                                <h3>Airport AI Assistant</h3>
                                <span className="bot-status"><i className="fa-solid fa-circle"></i> Online | Travel & Aviation Expert</span>
                            </div>
                        </div>
                    </div>

                    <div className="chat-messages" ref={chatMessagesRef}>
                        {messages.map((msg, index) => (
                            <div key={index} className={`message ${msg.sender === 'user' ? 'user-message' : 'bot-message'}`}>
                                <div 
                                    className="msg-content" 
                                    dangerouslySetInnerHTML={{ __html: msg.text }}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="chat-input-area">
                        <input 
                            type="text" 
                            value={inputValue} 
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask about flights, baggage, gates, transit..." 
                        />
                        <button onClick={handleSendMessage} id="sendBtn">
                            <i className="fa-solid fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
            </main>

            {/* الفوتر الموحد بالهوية البصرية الجديدة */}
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
        </div>
    );
}