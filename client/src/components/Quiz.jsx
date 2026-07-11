import React, { useState } from 'react';
import { Award, CheckCircle, XCircle, ArrowRight, RotateCcw, Lock } from 'lucide-react';
import { API_BASE } from '../config';


const QUESTIONS = [
  {
    id: 1,
    question: 'Which of the following sentences exhibits "nominalization" (smothering the action verb with a heavy noun)?',
    options: [
      'The professor analyzed the poem in detail.',
      'The professor conducted an analysis of the poem.',
      'The poem was analyzed thoroughly by the professor.',
      'Analyzing the poem required several hours of focus.'
    ],
    answer: 1, // index of option
    explanation: 'Sentence 2 uses the heavy noun phrase "conducted an analysis of" rather than the simple, active verb "analyzed".'
  },
  {
    id: 2,
    question: 'Identify the sentence that is written fully in the ACTIVE voice:',
    options: [
      'The book was written by Sinclair in 1924.',
      'Smith has been accused of plagiarism by the review board.',
      'The research team discovered a lost manuscript in the archive.',
      'Mistakes were made during the transcript transcription.'
    ],
    answer: 2,
    explanation: 'Sentence 3 features a direct subject ("research team") performing the action ("discovered") onto an object ("manuscript"). All other sentences use variations of helping verbs (was, has been, were) to place the object in the subject position (passive voice).'
  },
  {
    id: 3,
    question: 'Which of the following represents a "periodic sentence" layout (delaying the main clause until the end)?',
    options: [
      'We decided to cancel the seminar because the rain was heavy and the speaker was delayed.',
      'Because the rain was heavy and the speaker was delayed, we decided to cancel the seminar.',
      'The seminar was canceled by us; the rain was heavy and the speaker was delayed.',
      'We canceled the seminar, which was unfortunate, since the rain was heavy.'
    ],
    answer: 1,
    explanation: 'Sentence 2 suspends the independent clause ("we decided to cancel the seminar") until after the introductory dependent clauses, building rhetorical tension.'
  },
  {
    id: 4,
    question: 'In academic writing, which of the following is the most concise replacement for the verbose phrase "in order to"?',
    options: [
      'For the purpose of',
      'So as to',
      'To',
      'With a view to'
    ],
    answer: 2,
    explanation: '"To" is the most direct and efficient way to express intent, eliminating filler words.'
  },
  {
    id: 5,
    question: 'Which of these concepts is central to Homi Bhabha\'s postcolonial framework?',
    options: [
      'Aporia',
      'False Consciousness',
      'Hybridity & Mimicry',
      'The Mirror Stage'
    ],
    answer: 2,
    explanation: 'Homi Bhabha formulated the concepts of "hybridity" and "colonial mimicry" to describe the complex, split psychological spaces shared by the colonizer and colonized.'
  },
  {
    id: 6,
    question: 'Mary Wollstonecraft\'s pioneering feminist text, "A Vindication of the Rights of Woman" (1792), was written in response to which historical document?',
    options: [
      'The Declaration of Independence',
      'The French Constitution & Talleyrand\'s Report on Education',
      'Thomas Paine\'s Common Sense',
      'Rousseau\'s Social Contract'
    ],
    answer: 1,
    explanation: 'Wollstonecraft dedicated her work to Charles Maurice de Talleyrand-Périgord, whose 1791 report to the French National Assembly argued that women should only receive domestic education.'
  },
  {
    id: 7,
    question: 'Which of the following describes the literary device in: "The child is father of the man"?',
    options: [
      'Oxymoron',
      'Chiasmus',
      'Paradox',
      'Synecdoche'
    ],
    answer: 2,
    explanation: 'This line (from Wordsworth\'s "My Heart Leaps Up") is a paradox—a statement that appears self-contradictory but contains a deeper philosophical truth (that childhood experiences shape adulthood).'
  }
];

export default function Quiz({ user, onOpenAuth }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [syncStatus, setSyncStatus] = useState('');

  const handleSelect = (idx) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
  };

  const handleAnswer = () => {
    if (selectedOpt === null) return;
    
    const correct = selectedOpt === QUESTIONS[currentIdx].answer;
    if (correct) setScore(prev => prev + 1);
    setIsAnswered(true);
  };

  const handleNext = async () => {
    const nextIdx = currentIdx + 1;
    if (nextIdx < QUESTIONS.length) {
      setCurrentIdx(nextIdx);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
      
      // Sync score to backend if logged in
      if (user) {
        setSyncStatus('Saving score to database...');
        const token = localStorage.getItem('token');
        try {
          const res = await fetch(`${API_BASE}/user/quiz`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              score: score + (selectedOpt === QUESTIONS[currentIdx].answer ? 1 : 0),
              totalQuestions: QUESTIONS.length
            })
          });
          
          if (res.ok) {
            setSyncStatus('Score saved to your profile!');
          } else {
            setSyncStatus('Failed to sync score.');
          }
        } catch {
          setSyncStatus('Could not reach server to sync score.');
        }
      }
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
    setSyncStatus('');
  };

  if (showResult) {
    const finalScore = score;
    return (
      <div style={styles.container} className="fade-in">
        <div style={styles.resultCard} className="glass-card">
          <Award size={48} style={{ color: '#d4af37', marginBottom: '1rem' }} />
          <h2 style={styles.resultTitle}>Examination Complete</h2>
          <div style={styles.scoreText}>
            You scored <span style={styles.scoreHighlight}>{finalScore}</span> out of {QUESTIONS.length}
          </div>
          
          <p style={styles.feedbackText}>
            {finalScore === QUESTIONS.length && 'Flawless rhetoric! Your grasp of syntax and theory is exemplary.'}
            {finalScore >= 3 && finalScore < QUESTIONS.length && 'Good work. You display a solid grasp of formal standards with room for micro-tuning.'}
            {finalScore < 3 && 'Take time to study the Tips Hub and apply active restructuring.'}
          </p>

          {user ? (
            <div style={styles.syncAlert}>
              <span>{syncStatus}</span>
            </div>
          ) : (
            <div style={styles.authPrompt}>
              <Lock size={14} />
              <span>Join the portal to save your scores to the database.</span>
              <button onClick={onOpenAuth} style={styles.inlineAuthBtn}>Log In / Register</button>
            </div>
          )}

          <button onClick={handleReset} className="btn btn-primary" style={styles.retryBtn}>
            <RotateCcw size={16} />
            Attempt Again
          </button>
        </div>
      </div>
    );
  }

  const q = QUESTIONS[currentIdx];

  return (
    <div style={styles.container} className="fade-in">
      <header style={styles.header}>
        <h1 style={styles.title}>Rhetoric & Style Test</h1>
        <p style={styles.subtitle}>Test your mastery of advanced English syntax, vocabulary, and theory.</p>
      </header>

      <div style={styles.quizBox} className="glass-card">
        {/* Progress bar */}
        <div style={styles.progressBarBg}>
          <div 
            style={{
              ...styles.progressBarFill,
              width: `${((currentIdx) / QUESTIONS.length) * 100}%`
            }} 
          />
        </div>

        <div style={styles.qHeader}>
          <span style={styles.qNum}>Question {currentIdx + 1} of {QUESTIONS.length}</span>
        </div>

        <h3 style={styles.qText}>{q.question}</h3>

        <div style={styles.options}>
          {q.options.map((opt, idx) => {
            let optStyle = { ...styles.option };
            if (selectedOpt === idx) {
              optStyle = { ...optStyle, ...styles.optionSelected };
            }
            if (isAnswered) {
              if (idx === q.answer) {
                optStyle = { ...optStyle, ...styles.optionCorrect };
              } else if (selectedOpt === idx) {
                optStyle = { ...optStyle, ...styles.optionIncorrect };
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                style={optStyle}
                disabled={isAnswered}
              >
                <div style={styles.optIndicator}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span style={styles.optText}>{opt}</span>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div style={styles.explanationBox} className="fade-in">
            <h4 style={styles.expTitle}>
              {selectedOpt === q.answer ? (
                <CheckCircle size={16} style={{ color: '#10b981' }} />
              ) : (
                <XCircle size={16} style={{ color: '#ef4444' }} />
              )}
              {selectedOpt === q.answer ? 'Correct Reading' : 'Incorrect Reading'}
            </h4>
            <p style={styles.expText}>{q.explanation}</p>
          </div>
        )}

        <div style={styles.actions}>
          {!isAnswered ? (
            <button
              onClick={handleAnswer}
              className="btn btn-primary"
              disabled={selectedOpt === null}
              style={{ opacity: selectedOpt === null ? 0.6 : 1 }}
            >
              Submit Answer
            </button>
          ) : (
            <button onClick={handleNext} className="btn btn-primary" style={styles.nextBtn}>
              {currentIdx + 1 === QUESTIONS.length ? 'Finish Test' : 'Next Question'}
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '0 1rem 3rem 1rem',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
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
  quizBox: {
    background: 'rgba(22, 24, 38, 0.7)',
    padding: '2.5rem',
    position: 'relative',
    overflow: 'hidden',
  },
  progressBarBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '4px',
    background: 'rgba(255,255,255,0.05)',
  },
  progressBarFill: {
    height: '100%',
    background: 'var(--primary-gold)',
    boxShadow: '0 0 8px var(--primary-gold)',
    transition: 'width 0.3s ease',
  },
  qHeader: {
    marginBottom: '1rem',
  },
  qNum: {
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    color: '#d4af37',
    fontWeight: '700',
    letterSpacing: '0.08em',
  },
  qText: {
    fontSize: '1.35rem',
    lineHeight: '1.4',
    marginBottom: '1.5rem',
    fontFamily: 'var(--font-serif)',
  },
  options: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    marginBottom: '1.5rem',
  },
  option: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1rem',
    background: 'rgba(10, 11, 16, 0.5)',
    border: '1px solid rgba(255,255,255,0.05)',
    borderRadius: '8px',
    color: '#d1d5db',
    cursor: 'pointer',
    textAlign: 'left',
    fontFamily: 'var(--font-sans)',
    transition: 'all 0.15s ease',
    outline: 'none',
  },
  optionSelected: {
    borderColor: '#d4af37',
    background: 'rgba(212, 175, 55, 0.08)',
    color: '#f3f4f6',
  },
  optionCorrect: {
    borderColor: '#10b981',
    background: 'rgba(16, 185, 129, 0.08)',
    color: '#a7f3d0',
  },
  optionIncorrect: {
    borderColor: '#ef4444',
    background: 'rgba(239, 68, 68, 0.08)',
    color: '#fca5a5',
  },
  optIndicator: {
    width: '28px',
    height: '28px',
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '0.85rem',
  },
  optText: {
    fontSize: '0.95rem',
    lineHeight: '1.4',
  },
  explanationBox: {
    background: 'rgba(10, 11, 16, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    padding: '1.25rem',
    marginBottom: '1.5rem',
  },
  expTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.45rem',
    fontSize: '0.9rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    marginBottom: '0.45rem',
  },
  expText: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  },
  actions: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  nextBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  resultCard: {
    background: 'rgba(22, 24, 38, 0.7)',
    padding: '3rem',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  resultTitle: {
    fontSize: '1.85rem',
    marginBottom: '1rem',
  },
  scoreText: {
    fontSize: '1.25rem',
    marginBottom: '1rem',
    color: 'var(--text-secondary)',
  },
  scoreHighlight: {
    fontSize: '2rem',
    fontWeight: '800',
    color: '#d4af37',
  },
  feedbackText: {
    maxWidth: '500px',
    marginBottom: '1.5rem',
  },
  syncAlert: {
    fontSize: '0.85rem',
    color: '#10b981',
    background: 'rgba(16, 185, 129, 0.1)',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    marginBottom: '2rem',
  },
  authPrompt: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    background: 'rgba(10, 11, 16, 0.4)',
    padding: '0.65rem 1rem',
    borderRadius: '6px',
    border: '1px solid rgba(255,255,255,0.03)',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  inlineAuthBtn: {
    background: 'none',
    border: 'none',
    color: '#d4af37',
    fontWeight: '600',
    cursor: 'pointer',
    padding: '0.1rem',
    textDecoration: 'underline',
  },
  retryBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  }
};
