import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import '../assets/style-profile.css';

export default function Profile() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const [name, setName] = useState('Asmaa Wakkaf');
  const [email, setEmail] = useState('asmaa@example.com');
  const [phone, setPhone] = useState('+963 982 635 930');
  const [personalId, setPersonalId] = useState('AP-982465');

  const [isNameChanged, setIsNameChanged] = useState(false);
  const [isEmailChanged, setIsEmailChanged] = useState(false);
  const [isPhoneChanged, setIsPhoneChanged] = useState(false);
  const [isPersonalChanged, setIsPersonalChanged] = useState(false);

  const [avatar, setAvatar] = useState('https://cdn-icons-png.flaticon.com/512/3135/3135715.png');

  const handleAvatarChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatar(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (field, value) => {
    if (field === 'name') {
      setName(value);
      setIsNameChanged(value.trim() !== '');
    } else if (field === 'email') {
      setEmail(value);
      setIsEmailChanged(value.trim() !== '');
    } else if (field === 'phone') {
      setPhone(value);
      setIsPhoneChanged(value.trim() !== '');
    } else if (field === 'personal') {
      setPersonalId(value);
      setIsPersonalChanged(value.trim() !== '');
    }
  };

  const handleKeyDown = (e, fieldName) => {
    if (e.key === 'Enter') {
      e.target.blur();
      alert(`Profile ${fieldName} updated successfully!`);
      if (fieldName === 'Name') setIsNameChanged(false);
      if (fieldName === 'Email') setIsEmailChanged(false);
      if (fieldName === 'Phone') setIsPhoneChanged(false);
      if (fieldName === 'Personal ID') setIsPersonalChanged(false);
    }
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
          <Link to="/map" className={currentPath === '/map' ? 'active' : ''}>Maps & Gate</Link>
        </nav>
        <div className="user-profile active-profile" onClick={() => navigate('/profile')}>
          <span>👤 Profile</span>
        </div>
      </header>

      {/* محتوى البروفايل الرئيسي */}
      <main className="profile-container">
        <div className="profile-card">
          
          <div className="profile-header-info">
            <div className="profile-avatar-wrapper">
              <img id="userAvatar" src={avatar} alt="User Avatar" />
              <label htmlFor="avatarInput" className="edit-avatar-btn" title="Change Avatar">
                <i className="fa-solid fa-pen"></i>
              </label>
              <input type="file" id="avatarInput" accept="image/*" style={{ display: 'none' }} onChange={handleAvatarChange} />
            </div>
            <h2>{name}</h2>
            <p className="user-email">{email}</p>
            <span className="member-badge"><i className="fa-solid fa-crown"></i> Gold Member Passenger</span>
          </div>

          <div className="profile-body-grid">
            
            <div className="profile-fields-box">
              <div className="input-group">
                <label>Your Name (Click to edit, press Enter to save)</label>
                <div className="input-wrapper">
                  <input 
                    type="text" 
                    value={name}
                    className={isNameChanged ? 'input-modified' : ''}
                    placeholder="Enter Your New Name..." 
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, 'Name')}
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Your Email (Click to edit, press Enter to save)</label>
                <div className="input-wrapper">
                  <input 
                    type="email" 
                    value={email}
                    className={isEmailChanged ? 'input-modified' : ''}
                    placeholder="Enter Your New Email..." 
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, 'Email')}
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Your Mobile Phone (Click to edit, press Enter to save)</label>
                <div className="input-wrapper">
                  <input 
                    type="text" 
                    value={phone}
                    className={isPhoneChanged ? 'input-modified' : ''}
                    placeholder="Enter Your Mobile Phone..." 
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, 'Phone')}
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Personal / Boarding ID (Updates QR Code instantly)</label>
                <div className="input-wrapper">
                  <input 
                    type="text" 
                    value={personalId}
                    className={isPersonalChanged ? 'input-modified' : ''}
                    placeholder="Enter Personal/Boarding ID..." 
                    onChange={(e) => handleInputChange('personal', e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, 'Personal ID')}
                  />
                </div>
              </div>
            </div>

            <div className="barcode-section">
              <h3>Digital Boarding Pass QR</h3>
              <p>Scan code for fast-track verification at airport gates</p>
              <div className="barcode-box">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${personalId || 'AP-982465'}`} 
                  alt="User QR Code" 
                />
              </div>
              <span className="barcode-id">{personalId ? `${personalId}-QR` : 'AP-982465-QR'}</span>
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