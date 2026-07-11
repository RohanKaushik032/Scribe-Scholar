import React, { useState, useEffect } from 'react';
import { Users, Mail, Calendar, Bookmark, Award, AlertCircle, Check, Slash, Clock } from 'lucide-react';
import { API_BASE } from '../config';


export default function Roster() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRoster();
  }, []);

  const fetchRoster = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Access Denied. Please log in to view the Student Roster.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/admin/students`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to fetch roster.');
      }

      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (userId, newStatus) => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const endpoint = newStatus === 'approved' ? 'approve' : 'block';
      const res = await fetch(`${API_BASE}/admin/students/${userId}/${endpoint}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to update status.');
      }

      // Update local state statefully
      setStudents(prev => prev.map(student => 
        student.id === userId ? { ...student, status: newStatus } : student
      ));
    } catch (err) {
      alert(err.message);
    }
  };


  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <p style={{ color: '#d4af37' }}>Retrieving Student Register...</p>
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

  return (
    <div style={styles.container} className="fade-in">
      <header style={styles.header}>
        <h1 style={styles.title}>Student Roster Directory</h1>
        <p style={styles.subtitle}>Check which students have joined the portal, along with their study progress metrics.</p>
      </header>

      <div style={styles.rosterCard} className="glass-card">
        <div style={styles.rosterHeader}>
          <Users size={20} style={{ color: '#d4af37' }} />
          <h2 style={styles.rosterTitle}>Registered Scholars ({students.length})</h2>
        </div>

        {students.length === 0 ? (
          <div style={styles.emptyState}>
            <p>No students have registered in the portal yet.</p>
          </div>
        ) : (
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeaderRow}>
                  <th style={styles.th}>Username</th>
                  <th style={styles.th}>Email Address</th>
                  <th style={styles.th}>Password (Plain)</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Joined Date</th>
                  <th style={styles.th}>Saved Tips</th>
                  <th style={styles.th}>High Score (Quiz)</th>
                  <th style={styles.th}>Quiz Attempts</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => {
                  const highQuizScore = student.quizzes.reduce((max, q) => q.score > max ? q.score : max, 0);
                  const formattedDate = new Date(student.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  });

                  return (
                    <tr key={student.id} style={styles.tr}>
                      <td style={styles.tdUsername}>{student.username}</td>
                      <td style={styles.tdEmail}>
                        <div style={styles.emailContainer}>
                          <Mail size={14} style={{ color: '#d4af37', opacity: 0.8 }} />
                          <span>{student.email}</span>
                        </div>
                      </td>
                      <td style={styles.tdEmail}>
                        <span style={{ color: '#fca5a5', fontFamily: 'monospace', fontSize: '0.95rem' }}>
                          {student.password}
                        </span>
                      </td>
                      <td style={styles.tdMetric}>
                        {student.status === 'approved' && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', background: 'rgba(16, 185, 129, 0.15)', color: '#a7f3d0', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                            <Check size={12} /> Approved
                          </span>
                        )}
                        {student.status === 'blocked' && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', background: 'rgba(239, 68, 68, 0.15)', color: '#fca5a5', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                            <Slash size={12} /> Blocked
                          </span>
                        )}
                        {(student.status === 'pending' || !student.status) && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', background: 'rgba(245, 158, 11, 0.15)', color: '#fde047', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                            <Clock size={12} /> Pending
                          </span>
                        )}
                      </td>
                      <td style={styles.tdDate}>
                        <div style={styles.dateContainer}>
                          <Calendar size={14} style={{ color: 'var(--text-muted)' }} />
                          <span>{formattedDate}</span>
                        </div>
                      </td>
                      <td style={styles.tdMetric}>
                        <div style={styles.metricContainer}>
                          <Bookmark size={14} style={{ color: '#d4af37' }} />
                          <span>{student.bookmarksCount} tips</span>
                        </div>
                      </td>
                      <td style={styles.tdMetric}>
                        <div style={styles.metricContainer}>
                          <Award size={14} style={{ color: '#10b981' }} />
                          <span>{student.quizzes.length > 0 ? `${highQuizScore}/7` : 'N/A'}</span>
                        </div>
                      </td>
                      <td style={styles.tdCount}>
                        <span>{student.quizzes.length} times</span>
                      </td>
                      <td style={styles.tdMetric}>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          {student.status !== 'approved' && (
                            <button 
                              onClick={() => handleStatusChange(student.id, 'approved')}
                              style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid #10b981', color: '#a7f3d0', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 'bold', transition: 'background 0.2s' }}
                              title="Approve User"
                            >
                              Approve
                            </button>
                          )}
                          {student.status !== 'blocked' && (
                            <button 
                              onClick={() => handleStatusChange(student.id, 'blocked')}
                              style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#fca5a5', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 'bold', transition: 'background 0.2s' }}
                              title="Block User"
                            >
                              Block
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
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
  rosterCard: {
    padding: '2rem',
    background: 'rgba(22, 24, 38, 0.75)',
  },
  rosterHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    paddingBottom: '0.75rem',
    marginBottom: '1.5rem',
  },
  rosterTitle: {
    fontSize: '1.25rem',
    color: '#f3f4f6',
  },
  emptyState: {
    textAlign: 'center',
    padding: '3rem 1rem',
    color: 'var(--text-secondary)',
  },
  tableWrapper: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
  },
  tableHeaderRow: {
    borderBottom: '1px solid rgba(212, 175, 55, 0.3)',
  },
  th: {
    fontFamily: 'var(--font-serif)',
    fontSize: '0.9rem',
    color: '#d4af37',
    padding: '1rem',
    fontWeight: '600',
    letterSpacing: '0.04em',
  },
  tr: {
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    transition: 'background 0.2s',
    ':hover': {
      background: 'rgba(255, 255, 255, 0.02)',
    }
  },
  tdUsername: {
    padding: '1rem',
    fontWeight: '600',
    color: '#f3f4f6',
  },
  tdEmail: {
    padding: '1rem',
  },
  emailContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
  },
  tdDate: {
    padding: '1rem',
  },
  dateContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
  },
  tdMetric: {
    padding: '1rem',
  },
  metricContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.9rem',
    color: '#e5e7eb',
  },
  tdCount: {
    padding: '1rem',
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
  }
};
