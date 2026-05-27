import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Mail, AlertTriangle, Terminal } from 'lucide-react';
import './Register.css';

const Register = () => {
  const { register, user, error, loading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [usernameStatus, setUsernameStatus] = useState({ type: '', message: '' });
  const [checkingUsername, setCheckingUsername] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationError, setValidationError] = useState('');
  
  const navigate = useNavigate();

  useEffect(() => {
    // If already logged in, redirect to dashboard
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  // Debounced live username availability validator
  useEffect(() => {
    if (!username) {
      setUsernameStatus({ type: '', message: '' });
      return;
    }

    const slug = username.toLowerCase().trim();
    if (!/^[a-z0-9_-]+$/.test(slug)) {
      setUsernameStatus({ type: 'invalid', message: 'Only lowercase letters, numbers, hyphens, and underscores allowed' });
      return;
    }

    const reservedRoutes = [
      'admin', 'login', 'register', 'signup', 'dashboard', 'profile', 'projects', 
      'skills', 'settings', 'api', 'auth', 'portfolio', 'contact', 'index', 
      'home', 'root', 'static', 'assets', 'public', 'status'
    ];
    if (reservedRoutes.includes(slug)) {
      setUsernameStatus({ type: 'taken', message: 'Username already taken' });
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setCheckingUsername(true);
      setUsernameStatus({ type: 'checking', message: 'Checking availability...' });
      try {
        const response = await fetch(`http://localhost:5000/api/auth/check-username/${slug}`);
        const data = await response.json();
        if (data.success) {
          if (data.available) {
            setUsernameStatus({ type: 'available', message: 'Username is available' });
          } else {
            setUsernameStatus({ type: 'taken', message: 'Username already taken' });
          }
        } else {
          setUsernameStatus({ type: 'invalid', message: data.message || 'Validation error' });
        }
      } catch (err) {
        console.error('Username check error:', err);
        setUsernameStatus({ type: '', message: '' });
      } finally {
        setCheckingUsername(false);
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [username]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (!name || !email || !password || !confirmPassword || !username) {
      setValidationError('Please fill in all fields');
      return;
    }

    if (usernameStatus.type === 'taken') {
      setValidationError('Username already taken');
      return;
    }

    if (usernameStatus.type === 'invalid') {
      setValidationError('Please choose a valid username');
      return;
    }

    if (password.length < 6) {
      setValidationError('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match');
      return;
    }

    const result = await register(name, email, password, username);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="auth-page">
      <div className="glass-card auth-card">
        <div className="auth-header">
          <Terminal className="auth-icon" size={40} />
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Join CodeFolio and showcase your professional portfolio to the world.</p>
        </div>

        {(validationError || error) && (
          <div className="auth-error">
            <AlertTriangle size={16} />
            <span>{validationError || error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="name">Full Name</label>
            <div style={{ position: 'relative' }}>
              <User 
                size={18} 
                style={{ 
                  position: 'absolute', 
                  left: '14px', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)'
                }} 
              />
              <input
                id="name"
                type="text"
                className="form-input"
                style={{ paddingLeft: '44px' }}
                placeholder="Ada Lovelace"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* CHOOSE PORTFOLIO LINK USERNAME FIELD */}
          <div className="form-group">
            <label className="form-label" htmlFor="username">Choose Portfolio Link Username</label>
            <div style={{ position: 'relative' }}>
              <Terminal 
                size={18} 
                style={{ 
                  position: 'absolute', 
                  left: '14px', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)'
                }} 
              />
              <input
                id="username"
                type="text"
                className="form-input"
                style={{ paddingLeft: '44px' }}
                placeholder="preyansh"
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ''))}
                required
              />
            </div>
            
            {usernameStatus.message && (
              <div 
                style={{ 
                  fontSize: '11px', 
                  marginTop: '6px', 
                  fontWeight: 600,
                  color: 
                    usernameStatus.type === 'available' ? '#10b981' : 
                    usernameStatus.type === 'taken' ? '#ef4444' : 
                    usernameStatus.type === 'invalid' ? '#f59e0b' : '#94a3b8'
                }}
              >
                {usernameStatus.message}
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail 
                size={18} 
                style={{ 
                  position: 'absolute', 
                  left: '14px', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)'
                }} 
              />
              <input
                id="email"
                type="email"
                className="form-input"
                style={{ paddingLeft: '44px' }}
                placeholder="ada@CodeFolio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock 
                size={18} 
                style={{ 
                  position: 'absolute', 
                  left: '14px', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)'
                }} 
              />
              <input
                id="password"
                type="password"
                className="form-input"
                style={{ paddingLeft: '44px' }}
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '28px' }}>
            <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
            <div style={{ position: 'relative' }}>
              <Lock 
                size={18} 
                style={{ 
                  position: 'absolute', 
                  left: '14px', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)'
                }} 
              />
              <input
                id="confirmPassword"
                type="password"
                className="form-input"
                style={{ paddingLeft: '44px' }}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-auth-submit"
            disabled={loading}
          >
            {loading ? 'Creating space...' : 'Register'}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
