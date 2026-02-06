import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ICELogo from '../components/ICELogo';
import './Auth.css';

function EnvelopeIcon() {
  return (
    <span className="auth-field-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    </span>
  );
}

function LockIcon() {
  return (
    <span className="auth-field-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    </span>
  );
}

function EyeIcon({ open }) {
  return (
    <span className="auth-field-icon">
      {open ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
          <line x1="17" y1="5" x2="5" y2="19" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )}
    </span>
  );
}

function PadlockIcon() {
  return (
    <span className="auth-trust-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    </span>
  );
}

function ShieldIcon() {
  return (
    <span className="auth-trust-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    </span>
  );
}

function CheckShieldIcon() {
  return (
    <span className="auth-trust-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    </span>
  );
}

function LightningIcon() {
  return (
    <span className="auth-powered-icon">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    </span>
  );
}

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter email and password.');
      return;
    }
    const ok = login(email.trim(), password);
    if (ok) {
      navigate('/home');
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo-wrap">
          <ICELogo size={72} />
        </div>
        <h1 className="ice-logo-text">I.C.E</h1>
        <p className="auth-subtitle">In Case of Emergency</p>
        <p className="auth-tagline">Your emergency response coordinator across Africa</p>

        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <div className="auth-field">
            <div className="auth-field-inner">
              <EnvelopeIcon />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                autoComplete="username"
                autoFocus
              />
            </div>
          </div>
          <div className="auth-field">
            <div className="auth-field-inner">
              <LockIcon />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <EyeIcon open={showPassword} />
              </button>
            </div>
          </div>
          <div className="auth-forgot-wrap">
            <a href="#" className="auth-forgot" onClick={(e) => e.preventDefault()}>
              Forgot Password?
            </a>
          </div>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="btn-primary-ice">
            Login
          </button>
        </form>

        <div className="auth-register-wrap">
          <span>Don&apos;t have an account? </span>
          <Link to="/signup" className="auth-register-link">
            Register Now
          </Link>
        </div>
      </div>

      <div className="auth-trust">
        <div className="auth-trust-item">
          <PadlockIcon />
          <span>End-to-end encrypted communications</span>
        </div>
        <div className="auth-trust-item">
          <CheckShieldIcon />
          <span>GDPR &amp; African data protection compliant</span>
        </div>
        <div className="auth-trust-item">
          <ShieldIcon />
          <span>Trusted by security companies across Africa</span>
        </div>
      </div>

      <div className="auth-powered">
        <LightningIcon />
        <span className="auth-powered-text">Powered by Merita Technologies</span>
      </div>
    </div>
  );
}
