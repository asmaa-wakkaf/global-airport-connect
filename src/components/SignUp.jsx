import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../assets/style-signup.css';

export default function SignUp() {
    const location = useLocation();
    const navigate = useNavigate();

    const [selectedRole, setSelectedRole] = useState('traveler'); // 'traveler' | 'provider'
    const [showRoleModal, setShowRoleModal] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        email: '',
        password: '',
        confirmPassword: '',
        identityProofFile: null,
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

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
        setErrorMsg('');
        setShowRoleModal(false);
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setErrorMsg('');
        setFormData((prev) => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    const handleSignUp = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setErrorMsg('Passwords do not match.');
            return;
        }
        console.log('Signing up:', { role: selectedRole, ...formData });
        navigate(`/login?role=${selectedRole}`);
    };

    const handleGoogleSignUp = () => {
        console.log('Sign up with Google:', { role: selectedRole });
        navigate(selectedRole === 'provider' ? '/provider' : '/home');
    };

    return (
        <div className="login-body">
            {showRoleModal && (
                <div className="auth-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="signup-role-title">
                    <div className="auth-modal-card">
                        <h3 id="signup-role-title">Choose Account Role</h3>
                        <p>Select your role before filling out the registration fields</p>

                        <div className="role-modal-options">
                            <button
                                type="button"
                                className={`role-option-btn ${selectedRole === 'traveler' ? 'is-active' : ''}`}
                                onClick={() => handleChooseRole('traveler')}
                            >
                                <span className="role-option-icon">✈️</span>
                                <strong>Traveler</strong>
                                <small>Name, mobile, email & password</small>
                            </button>

                            <button
                                type="button"
                                className={`role-option-btn ${selectedRole === 'provider' ? 'is-active' : ''}`}
                                onClick={() => handleChooseRole('provider')}
                            >
                                <span className="role-option-icon">🏪</span>
                                <strong>Service Provider</strong>
                                <small>Account fields + identity proof file</small>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="login-container" style={{ maxWidth: '460px' }}>
                <div className="login-card">
                    <div className="login-header">
                        <div className="auth-top-bar">
                            <h2>Create Account</h2>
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
                                ? 'Register as a Service Provider on Global Airport Connect'
                                : 'Register as a Traveler on Global Airport Connect'}
                        </p>
                    </div>

                    <form onSubmit={handleSignUp}>
                        <div className="input-group">
                            <span className="icon">{selectedRole === 'provider' ? '🏢' : '👤'}</span>
                            <input
                                type="text"
                                name="name"
                                placeholder={selectedRole === 'provider' ? 'Enter Provider / Company Name' : 'Enter Your Name'}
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
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="Enter Your Password"
                                value={formData.password}
                                onChange={handleChange}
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

                        <div className="input-group password-group">
                            <span className="icon">🔒</span>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="confirmPassword"
                                placeholder="Confirm Password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {selectedRole === 'provider' && (
                            <div className="input-group">
                                <label className="file-upload-wrapper">
                                    <input
                                        type="file"
                                        name="identityProofFile"
                                        accept=".pdf,.jpg,.jpeg,.png"
                                        onChange={handleChange}
                                        required
                                    />
                                    <div className="upload-content">
                                        <span className="upload-icon">📎</span>
                                        <span>
                                            {formData.identityProofFile
                                                ? formData.identityProofFile.name
                                                : 'Upload Identity Proof File'}
                                        </span>
                                        <small>Required for service provider verification</small>
                                    </div>
                                </label>
                            </div>
                        )}

                        {errorMsg && <p className="auth-error-msg">{errorMsg}</p>}

                        <button type="submit" className="login-btn">
                            Sign Up
                        </button>
                    </form>

                    <div className="login-footer">
                        <p>
                            I already have an account?{' '}
                            <Link to={`/login?role=${selectedRole}`}>Login</Link>
                        </p>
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