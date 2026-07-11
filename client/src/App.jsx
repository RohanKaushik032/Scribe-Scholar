import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AuthPortal from './components/AuthPortal';
import Dashboard from './components/Dashboard';
import WritingSandbox from './components/WritingSandbox';
import TheoryMatrix from './components/TheoryMatrix';
import Quiz from './components/Quiz';
import Profile from './components/Profile';
import Roster from './components/Roster';
import { API_BASE } from './config';

// ... (rest unchanged down to fetchBookmarks)


export default function App() {
  const [user, setUser] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');


  // Load user session from LocalStorage on load
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
      fetchBookmarks();
    }
  }, []);

  const fetchBookmarks = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const res = await fetch(`${API_BASE}/user/profile`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setBookmarks(data.bookmarks || []);
      }
    } catch (err) {
      console.error('Failed to sync bookmarks from database:', err);
    }
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    fetchBookmarks();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setBookmarks([]);
    setActiveTab('dashboard');
  };

  const handleToggleBookmark = async (tipId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      setIsAuthOpen(true);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/user/bookmark`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ tipId })
      });
      const data = await res.json();

      if (res.ok) {
        if (data.bookmarked) {
          setBookmarks(prev => [...prev, tipId]);
        } else {
          setBookmarks(prev => prev.filter(id => id !== tipId));
        }
      }
    } catch (err) {
      console.error('Error toggling bookmark:', err);
    }
  };

  if (!user) {
    return <AuthPortal onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div style={styles.app}>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onLogout={handleLogout}
      />

      <main style={styles.main}>
        {activeTab === 'dashboard' && (
          <Dashboard
            user={user}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
        {activeTab === 'sandbox' && <WritingSandbox />}
        {activeTab === 'matrix' && <TheoryMatrix />}
        {activeTab === 'quiz' && (
          <Quiz
            user={user}
          />
        )}
        {activeTab === 'profile' && (
          <Profile
            user={user}
            onSelectTab={(tab) => setActiveTab(tab)}
          />
        )}
        {activeTab === 'roster' && user && (user.username.toLowerCase() === 'admin' || user.username.toLowerCase() === 'teacher') && <Roster />}
      </main>

      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <p>© 2026 Scribe & Scholar Portal. For Advanced Rhetoric & Literary Inquiry.</p>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  main: {
    flexGrow: 1,
    paddingBottom: '4rem',
  },
  footer: {
    background: 'rgba(10, 11, 16, 0.9)',
    borderTop: '1px solid rgba(212, 175, 55, 0.1)',
    padding: '1.5rem 0',
    marginTop: 'auto',
  },
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    textAlign: 'center',
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-serif)',
    letterSpacing: '0.04em',
  }
};
