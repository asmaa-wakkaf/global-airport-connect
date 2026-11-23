import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../assets/style-login.css';

export default function Login() {
    const location = useLocation();
    const navigate = useNavigate();

    const [loginType, setLoginType] = useState('traveler'); // traveler, insurance, fuel
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [identifier, setIdentifier] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        if (params.get('role') === 'fuel') {
            setLoginType('fuel');
        }
    }, [location]);

    const handleLogin = (e) => {
        e.preventDefault();
        if (loginType === 'fuel') {
            console.log("Fuel Station Login with:", { email, identifier });
        } else {
            console.log("Login with:", { email, password });
        }
        navigate('/home'); // التوجيه الفوري لصفحة المسافر/الخدمات الداخلية
    };

    const handleGoogleLogin = () => {
        console.log("Continue with Google clicked");
        navigate('/home');
    };

    return (
        <div className="login-body">
            <div className="login-container">
                <div className="login-card">
                    <div className="login-header">
                        <h2>Login</h2>
                        <p className="role-subtitle">
                            {loginType === 'fuel' ? 'Fuel Station Verification Portal' : 'Welcome back to Global Airport Connect'}
                        </p>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                        <button 
                            type="button"
                            onClick={() => setLoginType('traveler')}
                            style={{
                                flex: 1, padding: '8px', borderRadius: '10px', border: '1px solid #ced6e0',
                                background: loginType !== 'fuel' ? '#48669E' : '#f8f9fa',
                                color: loginType !== 'fuel' ? '#fff' : '#233455',
                                fontWeight: '600', fontSize: '0.8rem', cursor: 'pointer'
                            }}
                        >
                            Passenger / Insurance
                        </button>
                        <button 
                            type="button"
                            onClick={() => setLoginType('fuel')}
                            style={{
                                flex: 1, padding: '8px', borderRadius: '10px', border: '1px solid #ced6e0',
                                background: loginType === 'fuel' ? '#48669E' : '#f8f9fa',
                                color: loginType === 'fuel' ? '#fff' : '#233455',
                                fontWeight: '600', fontSize: '0.8rem', cursor: 'pointer'
                            }}
                        >
                            ⛽ Fuel Station
                        </button>
                    </div>

                    <form onSubmit={handleLogin}>
                        <div className="input-group">
                            <span className="icon">✉️</span>
                            <input 
                                type="email" 
                                placeholder={loginType === 'fuel' ? "Enter Station Email" : "Enter Your Email"} 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required 
                            />
                        </div>

                        {loginType === 'fuel' ? (
                            <div className="input-group">
                                <span className="icon">🆔</span>
                                <input 
                                    type="text" 
                                    placeholder="Enter Station Identifier (ID)" 
                                    value={identifier}
                                    onChange={(e) => setIdentifier(e.target.value)}
                                    required 
                                />
                            </div>
                        ) : (
                            <div className="input-group password-group">
                                <span className="icon">🔒</span>
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    placeholder="Enter Your Password" 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required 
                                />
                                <span className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? "👁️" : "👁️‍🗨️"}
                                </span>
                            </div>
                        )}

                        <button type="submit" className="login-btn">
                            Login
                        </button>
                    </form>

                    <div className="login-footer">
                        <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
                    </div>

                    {loginType !== 'fuel' && (
                        <>
                            <div className="divider">
                                <span>OR</span>
                            </div>
                            <button type="button" className="social-btn google-btn" onClick={handleGoogleLogin}>
                                <i className="fa-brands fa-google"></i> Continue with Google
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}