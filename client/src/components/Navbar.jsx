import React from 'react';
import { BookOpen, PenTool, Award, Globe, User, LogOut, Users } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, user, onLogout, onOpenAuth }) {
  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <div style={styles.logoContainer} onClick={() => setActiveTab('dashboard')}>
          <BookOpen style={styles.logoIcon} />
          <span style={styles.logoText}>Scribe & Scholar</span>
        </div>

        <div style={styles.navLinks}>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            style={styles.navBtn}
          >
            <Globe size={18} />
            <span style={styles.btnText}>Tips Hub</span>
          </button>
          
          <button
            onClick={() => setActiveTab('sandbox')}
            className={`tab-btn ${activeTab === 'sandbox' ? 'active' : ''}`}
            style={styles.navBtn}
          >
            <PenTool size={18} />
            <span style={styles.btnText}>Writing Sandbox</span>
          </button>

          <button
            onClick={() => setActiveTab('matrix')}
            className={`tab-btn ${activeTab === 'matrix' ? 'active' : ''}`}
            style={styles.navBtn}
          >
            <BookOpen size={18} />
            <span style={styles.btnText}>Theory Matrix</span>
          </button>

          <button
            onClick={() => setActiveTab('quiz')}
            className={`tab-btn ${activeTab === 'quiz' ? 'active' : ''}`}
            style={styles.navBtn}
          >
            <Award size={18} />
            <span style={styles.btnText}>Style Quiz</span>
          </button>

          {user && (user.username.toLowerCase() === 'admin' || user.username.toLowerCase() === 'teacher') && (
            <button
              onClick={() => setActiveTab('roster')}
              className={`tab-btn ${activeTab === 'roster' ? 'active' : ''}`}
              style={styles.navBtn}
            >
              <Users size={18} />
              <span style={styles.btnText}>Class Roster</span>
            </button>
          )}
        </div>


        <div style={styles.authContainer}>
          {user ? (
            <div style={styles.userProfile}>
              <button 
                onClick={() => setActiveTab('profile')} 
                style={{
                  ...styles.profileLinkBtn,
                  color: activeTab === 'profile' ? '#d4af37' : '#f3f4f6'
                }}
              >
                <User size={18} />
                <span style={styles.username}>{user.username}</span>
              </button>
              <button onClick={onLogout} style={styles.logoutBtn} title="Log Out">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button onClick={onOpenAuth} className="btn btn-primary" style={styles.loginBtn}>
              <User size={16} />
              Join Portal
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(10, 11, 16, 0.75)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(212, 175, 55, 0.15)',
    padding: '0.85rem 2rem',
    marginBottom: '2rem',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.65rem',
    cursor: 'pointer',
  },
  logoIcon: {
    color: '#d4af37',
    width: '24px',
    height: '24px',
  },
  logoText: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.25rem',
    fontWeight: '800',
    color: '#f3f4f6',
    letterSpacing: '0.08em',
  },
  navLinks: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center',
  },
  navBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.45rem',
  },
  btnText: {
    fontSize: '0.9rem',
  },
  authContainer: {
    display: 'flex',
    alignItems: 'center',
  },
  userProfile: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  profileLinkBtn: {
    background: 'none',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    cursor: 'pointer',
    fontFamily: 'var(--font-sans)',
    fontWeight: '500',
    fontSize: '0.9rem',
    transition: 'color 0.2s',
  },
  username: {
    maxWidth: '120px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  logoutBtn: {
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.2)',
    color: '#ef4444',
    padding: '0.45rem',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
  },
  loginBtn: {
    padding: '0.5rem 1rem',
    fontSize: '0.85rem',
  }
};
