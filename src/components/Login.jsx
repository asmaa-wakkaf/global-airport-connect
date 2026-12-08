import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../assets/style-login.css';

export default function Login() {
    const location = useLocation();
    const navigate = useNavigate();

    const [selectedRole, setSelectedRole] = useState('traveler'); // 'traveler' | 'provider'
    const [showRoleModal, setShowRoleModal] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const roleParam = params.get('role');
        if (roleParam === 'provider' || roleParam === 'insurance') {
            setSelectedRole('provider');
            setShowRoleModal(false);
        } else if (roleParam === 'traveler') {
            setSelectedRole('traveler');
            setShowRoleModal(false);
        } else {
            setShowRoleModal(true);
        }
    }, [location]);

    const handleChooseRole = (role) => {
        setSelectedRole(role);
        setShowRoleModal(false);
    };

    const redirectAfterAuth = (role) => {
        if (role === 'provider') {
            navigate('/provider');
        } else {
            navigate('/home');
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        console.log('Login submitted:', { role: selectedRole, email, password });
        redirectAfterAuth(selectedRole);
    };

    const handleGoogleLogin = () => {
        console.log('Continue with Google:', { role: selectedRole });
        redirectAfterAuth(selectedRole);
    };

    return (
        <div className="login-body">
            {showRoleModal && (
                <div className="auth-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="login-role-title">
                    <div className="auth-modal-card">
                        <h3 id="login-role-title">Choose Account Role</h3>
                        <p>Select how you want to sign in to Global Airport Connect</p>

                        <div className="role-modal-options">
                            <button
                                type="button"
                                className={`role-option-btn ${selectedRole === 'traveler' ? 'is-active' : ''}`}
                                onClick={() => handleChooseRole('traveler')}
                            >
                                <span className="role-option-icon">✈️</span>
                                <strong>Traveler</strong>
                                <small>Flights, map, dining, baggage & wallet</small>
                            </button>

                            <button
                                type="button"
                                className={`role-option-btn ${selectedRole === 'provider' ? 'is-active' : ''}`}
                                onClick={() => handleChooseRole('provider')}
                            >
                                <span className="role-option-icon">🏪</span>
                                <strong>Service Provider</strong>
                                <small>Manage services, menus, orders & updates</small>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="login-container">
                <div className="login-card">
                    <div className="login-header">
                        <div className="auth-top-bar">
                            <h2>Login</h2>
                            <button
                                type="button"
                                className="change-role-link"
                                onClick={() => setShowRoleModal(true)}
                            >
                                {selectedRole === 'provider' ? '🏪 Service Provider' : '✈️ Traveler'} • Change
                            </button>
                        </div>
                        <p className="role-subtitle">
                            {selectedRole === 'provider'
                                ? 'Service Provider Portal • Global Airport Connect'
                                : 'Traveler Account • Global Airport Connect'}
                        </p>
                    </div>

                    <form onSubmit={handleLogin}>
                        <div className="input-group">
                            <span className="icon">✉️</span>
                            <input
                                type="email"
                                placeholder="Enter Your Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group password-group">
                            <span className="icon">🔒</span>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter Your Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <span
                                className="toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                                role="button"
                                tabIndex={0}
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? '👁️' : '👁️‍🗨️'}
                            </span>
                        </div>

                        <button type="submit" className="login-btn">
                            Login
                        </button>
                    </form>

                    <div className="login-footer">
                        <p>
                            Don't have an account?{' '}
                            <Link to={`/signup?role=${selectedRole}`}>Sign Up</Link>
                        </p>
                    </div>

                    <div className="divider">
                        <span>OR</span>
                    </div>

                    <button type="button" className="social-btn google-btn" onClick={handleGoogleLogin}>
                        <i className="fa-brands fa-google"></i> Continue with Google
                    </button>
                </div>
            </div>
        </div>
    );
}