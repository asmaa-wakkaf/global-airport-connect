import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../assets/style-signup.css';

export default function SignUp() {
    const location = useLocation();
    const navigate = useNavigate();

    const [selectedRole, setSelectedRole] = useState('traveler');
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        email: '',
        password: '',
        confirmPassword: '',
        commercialFile: null
    });
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const roleParam = params.get('role');
        if (roleParam === 'insurance') {
            setSelectedRole('insurance');
        } else if (roleParam === 'traveler') {
            setSelectedRole('traveler');
        }
    }, [location]);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: files ? files[0] : value
        }));
    };

    const handleSignUp = (e) => {
        e.preventDefault();
        console.log(`Signing up as [${selectedRole}] with:`, formData);
        navigate('/login');
    };

    const handleGoogleSignUp = () => {
        console.log("Sign up with Google clicked for role:", selectedRole);
        navigate('/home');
    };

    return (
        <div className="login-body">
            <div className="login-container" style={{ maxWidth: '460px' }}>
                <div className="login-card">
                    <div className="login-header">
                        <h2>Create Account</h2>
                        <p className="role-subtitle">Join Global Airport Connect platform</p>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                        <button 
                            type="button"
                            onClick={() => setSelectedRole('traveler')}
                            style={{
                                flex: 1, padding: '10px', borderRadius: '12px', border: '1px solid #ced6e0',
                                background: selectedRole === 'traveler' ? '#48669E' : '#f8f9fa',
                                color: selectedRole === 'traveler' ? '#fff' : '#233455',
                                fontWeight: '600', fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.3s'
                            }}
                        >
                            ✈️ Passenger
                        </button>
                        <button 
                            type="button"
                            onClick={() => setSelectedRole('insurance')}
                            style={{
                                flex: 1, padding: '10px', borderRadius: '12px', border: '1px solid #ced6e0',
                                background: selectedRole === 'insurance' ? '#48669E' : '#f8f9fa',
                                color: selectedRole === 'insurance' ? '#fff' : '#233455',
                                fontWeight: '600', fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.3s'
                            }}
                        >
                            🛡️ Insurance Partner
                        </button>
                    </div>

                    <form onSubmit={handleSignUp}>
                        {selectedRole === 'traveler' && (
                            <>
                                <div className="input-group">
                                    <span className="icon">👤</span>
                                    <input 
                                        type="text" 
                                        name="name"
                                        placeholder="Enter Your Name" 
                                        value={formData.name}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <div className="input-group">
                                    <span className="icon">📱</span>
                                    <input 
                                        type="tel" 
                                        name="mobile"
                                        placeholder="Enter Your Mobile Phone" 
                                        value={formData.mobile}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <div className="input-group">
                                    <span className="icon">✉️</span>
                                    <input 
                                        type="email" 
                                        name="email"
                                        placeholder="Enter Your Email" 
                                        value={formData.email}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <div className="input-group password-group">
                                    <span className="icon">🔒</span>
                                    <input 
                                        type={showPassword ? "text" : "password"} 
                                        name="password"
                                        placeholder="Enter Your Password" 
                                        value={formData.password}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <div className="input-group password-group">
                                    <span className="icon">🔒</span>
                                    <input 
                                        type={showPassword ? "text" : "password"} 
                                        name="confirmPassword"
                                        placeholder="Rewrite Password" 
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                            </>
                        )}

                        {selectedRole === 'insurance' && (
                            <>
                                <div className="input-group">
                                    <span className="icon">🏢</span>
                                    <input 
                                        type="text" 
                                        name="name"
                                        placeholder="Enter Company Name" 
                                        value={formData.name}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <div className="input-group">
                                    <span className="icon">📱</span>
                                    <input 
                                        type="tel" 
                                        name="mobile"
                                        placeholder="Enter Mobile Phone" 
                                        value={formData.mobile}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <div className="input-group">
                                    <span className="icon">✉️</span>
                                    <input 
                                        type="email" 
                                        name="email"
                                        placeholder="Enter Official Email" 
                                        value={formData.email}
                                        onChange={handleChange}
                                        required 
                                    />
                                </div>
                                <div className="input-group">
                                    <label className="file-upload-wrapper">
                                        <input 
                                            type="file" 
                                            name="commercialFile"
                                            onChange={handleChange}
                                            required 
                                        />
                                        <div className="upload-content">
                                            <span className="upload-icon">📎</span>
                                            <span>{formData.commercialFile ? formData.commercialFile.name : "Upload Commercial Register"}</span>
                                            <small>Required for official verification</small>
                                        </div>
                                    </label>
                                </div>
                            </>
                        )}

                        <button type="submit" className="login-btn">
                            Sign Up
                        </button>
                    </form>

                    <div className="login-footer">
                        <p>I already have an account? <Link to="/login">Login</Link></p>
                    </div>

                    <div className="divider">
                        <span>OR</span>
                    </div>
                    <button type="button" className="social-btn google-btn" onClick={handleGoogleSignUp}>
                        <i className="fa-brands fa-google"></i> Continue with Google
                    </button>
                </div>
            </div>
        </div>
    );
}