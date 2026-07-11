import React, { useState, useEffect } from 'react';
import { User, Mail, Calendar, Bookmark, Award, AlertCircle, ArrowUpRight } from 'lucide-react';
import { API_BASE } from '../config';


const TIPS_LOOKUP = {
  'w1': { title: 'Constructing the Debatable Thesis', author: 'Prof. Evelyn Sinclair', category: 'Writing' },
  'w2': { title: 'The Rhetorical Power of Periodic Sentences', author: 'Dr. Helen Vance', category: 'Writing' },
  'w3': { title: 'Dismantling Nominalization (The Smothered Verb)', author: 'Aethelgard Rhetoric Council', category: 'Writing' },
  's1': { title: 'Rhythmic Cadence & Pitch Accentuations', author: 'Prof. Charles Bradley', category: 'Speaking' },
  's2': { title: 'Integrating Aristotelian Modes of Persuasion', author: 'Rhetoric Laboratory', category: 'Speaking' },
  's3': { title: 'The Art of the Deliberate Silence', author: 'Dr. Helen Vance', category: 'Speaking' },
  'v1': { title: 'Epistemological vs. Ontological', author: 'Prof. Evelyn Sinclair', category: 'Vocabulary' },
  'v2': { title: 'Hermeneutics of Suspicion', author: 'Dr. Charles Bradley', category: 'Vocabulary' },
  'v3': { title: 'Aporetic impasses in Texts', author: 'Aethelgard Rhetoric Council', category: 'Vocabulary' }
};

export default function Profile({ user, onSelectTab }) {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Session expired. Please log in.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/user/profile`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to retrieve profile data.');
      }

      setProfileData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <p style={{ color: '#d4af37' }}>Retrieving Scholarly Records...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.errorCard} className="glass-card">
          <AlertCircle size={24} style={{ color: '#ef4444' }} />
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const { username, email, createdAt, bookmarks = [], quizzes = [] } = profileData;
  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div style={styles.container} className="fade-in">
      <header style={styles.header}>
        <h1 style={styles.title}>Scholar Portfolio</h1>
        <p style={styles.subtitle}>Your academic registration details, saved findings, and style marks.</p>
      </header>

      <div style={styles.layout}>
        {/* Profile Card */}
        <div style={styles.sidebar}>
          <div style={styles.avatar}>
            {username.substring(0, 2).toUpperCase()}
          </div>
          <h2 style={styles.profileName}>{username}</h2>
          <span style={styles.roleTag}>Academic Member</span>
          
          <div style={styles.divider} />
          
          <div style={styles.infoRow}>
            <Mail size={16} style={{ color: '#d4af37' }} />
            <span style={styles.infoText}>{email}</span>
          </div>

          <div style={styles.infoRow}>
            <Calendar size={16} style={{ color: '#d4af37' }} />
            <span style={styles.infoText}>Joined {formattedDate}</span>
          </div>
        </div>

        {/* Portfolio Tabs */}
        <div style={styles.mainContent}>
          {/* Saved Bookmarks */}
          <div style={styles.section} className="glass-card">
            <h3 style={styles.sectionTitle}>
              <Bookmark size={20} style={{ color: '#d4af37' }} />
              Saved Insights ({bookmarks.length})
            </h3>
            
            {bookmarks.length === 0 ? (
              <div style={styles.emptyState}>
                <p>No saved tips found. Browse the Tips Hub to bookmark useful advice.</p>
                <button onClick={() => onSelectTab('dashboard')} className="btn btn-outline" style={styles.emptyBtn}>
                  Browse Tips Hub
                </button>
              </div>
            ) : (
              <div style={styles.list}>
                {bookmarks.map(tipId => {
                  const tip = TIPS_LOOKUP[tipId];
                  if (!tip) return null;
                  return (
                    <div key={tipId} style={styles.itemRow}>
                      <div style={styles.itemMeta}>
                        <span style={styles.itemCat}>{tip.category}</span>
                        <span style={styles.itemTitle}>{tip.title}</span>
                      </div>
                      <button onClick={() => onSelectTab('dashboard')} style={styles.viewLinkBtn}>
                        Examine
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quiz Attempts */}
          <div style={styles.section} className="glass-card">
            <h3 style={styles.sectionTitle}>
              <Award size={20} style={{ color: '#d4af37' }} />
              Quiz Record History ({quizzes.length})
            </h3>

            {quizzes.length === 0 ? (
              <div style={styles.emptyState}>
                <p>No test marks recorded. Take a Style Quiz to benchmark your syntax skills.</p>
                <button onClick={() => onSelectTab('quiz')} className="btn btn-outline" style={styles.emptyBtn}>
                  Attempt Style Quiz
                </button>
              </div>
            ) : (
              <div style={styles.list}>
                {quizzes.map((quiz, i) => {
                  const percent = Math.round((quiz.score / quiz.totalQuestions) * 100);
                  const attemptDate = new Date(quiz.timestamp).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  });
                  return (
                    <div key={i} style={styles.itemRow}>
                      <div style={styles.itemMeta}>
                        <span style={styles.itemDate}>{attemptDate}</span>
                        <span style={styles.itemTitle}>
                          Rhetoric Test Score: {quiz.score}/{quiz.totalQuestions} ({percent}%)
                        </span>
                      </div>
                      <div style={styles.barContainer}>
                        <div style={{ ...styles.barFill, width: `${percent}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem 3rem 1rem',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2.5rem',
  },
  title: {
    fontSize: '2.5rem',
    color: '#f3f4f6',
    marginBottom: '0.5rem',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '1.05rem',
  },
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '300px',
  },
  errorCard: {
    maxWidth: '500px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    borderColor: '#ef4444',
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '300px 1fr',
    gap: '2rem',
    alignItems: 'start',
    '@media (max-width: 800px)': {
      gridTemplateColumns: '1fr',
    }
  },
  sidebar: {
    background: 'rgba(22, 24, 38, 0.75)',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    borderRadius: '12px',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  avatar: {
    width: '70px',
    height: '70px',
    background: 'linear-gradient(135deg, #d4af37 0%, #a855f7 100%)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.75rem',
    fontWeight: 'bold',
    color: '#0a0b10',
    marginBottom: '1rem',
    boxShadow: '0 0 15px rgba(212, 175, 55, 0.3)',
  },
  profileName: {
    fontSize: '1.5rem',
    marginBottom: '0.25rem',
  },
  roleTag: {
    background: 'rgba(212, 175, 55, 0.1)',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    color: '#d4af37',
    fontSize: '0.75rem',
    padding: '0.15rem 0.5rem',
    borderRadius: '4px',
    textTransform: 'uppercase',
    fontWeight: '600',
    marginBottom: '1.5rem',
  },
  divider: {
    width: '100%',
    height: '1px',
    background: 'rgba(255, 255, 255, 0.05)',
    margin: '1rem 0',
  },
  infoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.65rem',
    width: '100%',
    marginBottom: '0.85rem',
  },
  infoText: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  mainContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  section: {
    padding: '2rem',
  },
  sectionTitle: {
    fontSize: '1.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    paddingBottom: '0.75rem',
    marginBottom: '1.25rem',
  },
  emptyState: {
    textAlign: 'center',
    padding: '2.5rem 1rem',
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
  },
  emptyBtn: {
    marginTop: '1rem',
    fontSize: '0.8rem',
    padding: '0.5rem 1rem',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  itemRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.85rem 1rem',
    background: 'rgba(10, 11, 16, 0.4)',
    border: '1px solid rgba(255, 255, 255, 0.03)',
    borderRadius: '6px',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  itemMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    flexWrap: 'wrap',
  },
  itemCat: {
    background: 'rgba(212, 175, 55, 0.1)',
    color: '#d4af37',
    fontSize: '0.7rem',
    padding: '0.1rem 0.4rem',
    borderRadius: '3px',
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  itemTitle: {
    fontSize: '0.9rem',
    color: '#e5e7eb',
    fontWeight: '500',
  },
  itemDate: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
  },
  viewLinkBtn: {
    background: 'none',
    border: 'none',
    color: '#d4af37',
    fontSize: '0.8rem',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.2rem',
  },
  barContainer: {
    width: '100px',
    height: '6px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #d4af37 0%, #10b981 100%)',
    borderRadius: '3px',
  }
};
