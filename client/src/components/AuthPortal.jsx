import React, { useState } from 'react';
import { Lock, Mail, User, AlertCircle, CheckCircle, GraduationCap, ShieldAlert, MessageSquare } from 'lucide-react';
import { API_BASE } from '../config';



export default function AuthPortal({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [emailOrUsername, setEmailOrUsername] = useState(''); // for login
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRegisteredPending, setIsRegisteredPending] = useState(false);


  const resetFields = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setEmailOrUsername('');
    setError('');
    setSuccess('');
  };

  const handleToggle = () => {
    setIsLogin(!isLogin);
    resetFields();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const API_URL = `${API_BASE}/auth`;

    if (isLogin) {
      if (!emailOrUsername || !password) {
        setError('Please fill in all fields.');
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_URL}/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ emailOrUsername, password })
        });
        const data = await res.json();
        
        if (!res.ok) {
          throw new Error(data.message || 'Login failed.');
        }

        setSuccess('Access granted. Welcome back, Scholar.');
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        setTimeout(() => {
          onAuthSuccess(data.user);
        }, 1000);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    } else {
      if (!username || !email || !password || !confirmPassword) {
        setError('Please fill in all fields.');
        setLoading(false);
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setError('Please enter a valid, legitimate email address (e.g. name@domain.com).');
        setLoading(false);
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        setLoading(false);
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_URL}/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, email, password })
        });
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || 'Registration failed.');
        }

        setSuccess(data.message || 'Registration submitted for validation.');
        setIsRegisteredPending(true);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div style={styles.container} className="fade-in">
      <div style={styles.branding}>
        <div style={styles.logoRow}>
          <GraduationCap size={40} style={{ color: '#d4af37' }} />
          <h1 style={styles.brandTitle}>Scribe & Scholar</h1>
        </div>
        <p style={styles.brandSubtitle}>Advanced Rhetoric, Literary Analysis, and Styling Platform</p>
      </div>

      <div style={styles.card} className="glass-card">
        {/* Strict Internal student notice */}
        <div style={styles.noticeAlert}>
          <ShieldAlert size={18} style={{ color: '#d4af37', flexShrink: 0 }} />
          <span>Notice: This portal is strictly for internal MA English students.</span>
        </div>

        {/* Open community note */}
        <div style={styles.communityNote}>
          <MessageSquare size={18} style={{ color: '#c084fc', flexShrink: 0, marginTop: '0.15rem' }} />
          <div style={styles.communityText}>
            <span style={styles.communityBadge}>Community Sync (Coming Soon)</span>
            <span style={{ fontSize: '0.8rem', color: '#e9d5ff', marginTop: '0.2rem' }}>
              We are establishing a collaborative ecosystem (similar to Redis & Discord) for aspirants to learn, share, and connect socially. 
              <strong> We recommend registering using your Instagram handle as your username </strong> 
              so peers can find and connect with you instantly once we are live! (Instagram handle is recommended).
            </span>
          </div>
        </div>

        <h2 style={styles.title}>{isLogin ? 'Sign In to Portal' : 'Register Scholar'}</h2>
        <p style={styles.subtitle}>
          {isLogin ? 'Provide your credentials to access research insights.' : 'Create your account to save notes and track grades.'}
        </p>

        {error && (
          <div style={styles.alertError}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div style={styles.alertSuccess}>
            <CheckCircle size={16} />
            <span>{success}</span>
          </div>
        )}

        {isRegisteredPending ? (
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <div style={{
                background: 'rgba(212, 175, 55, 0.1)',
                border: '1.5px solid #d4af37',
                borderRadius: '50%',
                padding: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 25px rgba(212, 175, 55, 0.15)'
              }}>
                <GraduationCap size={40} style={{ color: '#d4af37' }} />
              </div>
            </div>
            <h3 style={{ color: '#f3f4f6', fontSize: '1.25rem', marginBottom: '0.75rem', fontFamily: 'var(--font-serif)' }}>
              Registration Submitted
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.6', marginBottom: '1.75rem' }}>
              Your credentials are currently undergoing validation. Please come back after some time.
            </p>
            <button 
              onClick={() => {
                setIsRegisteredPending(false);
                setIsLogin(true);
                resetFields();
              }}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              Return to Sign In
            </button>
          </div>
        ) : (
          <>
            <form onSubmit={handleSubmit} style={styles.form}>
              {isLogin ? (
                <div style={styles.fieldGroup}>
                  <div style={styles.inputWrapper}>
                    <User size={18} style={styles.inputIcon} />
                    <input
                      type="text"
                      placeholder="Username or Email"
                      value={emailOrUsername}
                      onChange={(e) => setEmailOrUsername(e.target.value)}
                      className="form-input"
                      style={styles.input}
                      disabled={loading}
                    />
                  </div>
                  <div style={styles.inputWrapper}>
                    <Lock size={18} style={styles.inputIcon} />
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="form-input"
                      style={styles.input}
                      disabled={loading}
                    />
                  </div>
                </div>
              ) : (
                <div style={styles.fieldGroup}>
                  <div style={styles.inputWrapper}>
                    <User size={18} style={styles.inputIcon} />
                    <input
                      type="text"
                      placeholder="Scholar Alias (Username)"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="form-input"
                      style={styles.input}
                      disabled={loading}
                    />
                  </div>
                  <div style={styles.inputWrapper}>
                    <Mail size={18} style={styles.inputIcon} />
                    <input
                      type="email"
                      placeholder="Academic Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="form-input"
                      style={styles.input}
                      disabled={loading}
                    />
                  </div>
                  <div style={styles.inputWrapper}>
                    <Lock size={18} style={styles.inputIcon} />
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="form-input"
                      style={styles.input}
                      disabled={loading}
                    />
                  </div>
                  <div style={styles.inputWrapper}>
                    <Lock size={18} style={styles.inputIcon} />
                    <input
                      type="password"
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="form-input"
                      style={styles.input}
                      disabled={loading}
                    />
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary" style={styles.submitBtn} disabled={loading}>
                {loading ? 'Processing...' : isLogin ? 'Access Portal' : 'Register Account'}
              </button>
            </form>

            <div style={styles.toggleFooter}>
              <span>{isLogin ? "New to the platform?" : "Have an account?"}</span>
              <button onClick={handleToggle} style={styles.toggleBtn} disabled={loading}>
                {isLogin ? 'Create Scholar Account' : 'Sign In'}
              </button>
            </div>
          </>
        )}
      </div>
      
      <div style={styles.fineprint}>
        © 2026 Scribe & Scholar. Developed for Advanced Inquiry & Literary Rhetoric.
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem 1rem',
    backgroundAttachment: 'fixed',
  },
  branding: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  logoRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
    marginBottom: '0.5rem',
  },
  brandTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '2.5rem',
    fontWeight: '800',
    color: '#f3f4f6',
    letterSpacing: '0.08em',
  },
  brandSubtitle: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    maxWidth: '450px',
    lineHeight: '1.5',
  },
  card: {
    width: '100%',
    maxWidth: '440px',
    padding: '2.5rem',
    background: 'rgba(22, 24, 38, 0.85)',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(212, 175, 55, 0.1)',
  },
  noticeAlert: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.65rem',
    background: 'rgba(212, 175, 55, 0.08)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    color: '#d4af37',
    padding: '0.75rem 1rem',
    borderRadius: '6px',
    fontSize: '0.8rem',
    fontWeight: '600',
    lineHeight: '1.4',
    marginBottom: '1rem',
  },
  communityNote: {
    display: 'flex',
    alignItems: 'start',
    gap: '0.75rem',
    background: 'rgba(168, 85, 247, 0.06)',
    border: '1px solid rgba(168, 85, 247, 0.2)',
    color: '#e9d5ff',
    padding: '1rem',
    borderRadius: '8px',
    fontSize: '0.825rem',
    lineHeight: '1.5',
    marginBottom: '1.5rem',
    boxShadow: '0 0 15px rgba(168, 85, 247, 0.05)',
  },
  communityText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
  },
  communityBadge: {
    background: 'rgba(168, 85, 247, 0.15)',
    color: '#d8b4fe',
    border: '1px solid rgba(168, 85, 247, 0.3)',
    fontSize: '0.65rem',
    fontWeight: '700',
    padding: '0.1rem 0.45rem',
    borderRadius: '4px',
    width: 'fit-content',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  title: {
    fontSize: '1.6rem',
    marginBottom: '0.35rem',
    textAlign: 'center',
    color: '#f3f4f6',
  },
  subtitle: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    marginBottom: '1.5rem',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '1rem',
    color: '#d4af37',
    opacity: 0.7,
  },
  input: {
    paddingLeft: '2.75rem',
  },
  submitBtn: {
    width: '100%',
    marginTop: '0.5rem',
  },
  alertError: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.2)',
    color: '#fca5a5',
    padding: '0.75rem 1rem',
    borderRadius: '6px',
    fontSize: '0.85rem',
    marginBottom: '1rem',
  },
  alertSuccess: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'rgba(16, 185, 129, 0.1)',
    border: '1px solid rgba(16, 185, 129, 0.2)',
    color: '#a7f3d0',
    padding: '0.75rem 1rem',
    borderRadius: '6px',
    fontSize: '0.85rem',
    marginBottom: '1rem',
  },
  toggleFooter: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '0.5rem',
    marginTop: '1.5rem',
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
  },
  toggleBtn: {
    background: 'none',
    border: 'none',
    color: '#d4af37',
    fontWeight: '600',
    cursor: 'pointer',
    padding: '0.1rem',
    transition: 'color 0.2s',
  },
  fineprint: {
    marginTop: '2.5rem',
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    textAlign: 'center',
    fontFamily: 'var(--font-serif)',
  }
};
