import React, { useState, useEffect } from 'react';
import { PenTool, CheckCircle, AlertTriangle, Lightbulb, Sparkles } from 'lucide-react';

const WORDY_DICTIONARY = {
  'due to the fact that': 'because',
  'in order to': 'to',
  'at this point in time': 'now',
  'a large number of': 'many',
  'with the exception of': 'except',
  'utilize': 'use',
  'utilizing': 'using',
  'in spite of the fact that': 'although',
  'in the near future': 'soon',
  'conduct an analysis of': 'analyze',
  'take into consideration': 'consider',
  'has the ability to': 'can',
  'first and foremost': 'first',
  'in close proximity to': 'near',
  'with regard to': 'about',
  'it is interesting to note that': '(remove this prefix)'
};

const IRREGULAR_PAST_PARTICIPLES = [
  'written', 'seen', 'known', 'broken', 'done', 'taken', 'chosen', 'given', 'found',
  'read', 'built', 'drawn', 'shown', 'made', 'spent', 'caught', 'taught', 'bought',
  'thought', 'understood', 'heard', 'begun', 'forgotten', 'spoken', 'driven', 'fallen'
];

export default function WritingSandbox() {
  const [text, setText] = useState('');
  const [metrics, setMetrics] = useState({
    passiveCount: 0,
    wordyCount: 0,
    longSentenceCount: 0,
    readabilityScore: 'Excellent',
    suggestions: []
  });

  useEffect(() => {
    analyzeText(text);
  }, [text]);

  const analyzeText = (inputText) => {
    if (!inputText.trim()) {
      setMetrics({
        passiveCount: 0,
        wordyCount: 0,
        longSentenceCount: 0,
        readabilityScore: 'Empty',
        suggestions: []
      });
      return;
    }

    const suggestionsList = [];
    
    // --- 1. Passive Voice Detection ---
    // Look for to-be verbs + verb ending in 'ed' OR irregular past participles
    const beVerbs = '\\b(is|am|are|was|were|be|been|being)\\b';
    const regexPassiveEd = new RegExp(`${beVerbs}\\s+(\\w+ed)\\b`, 'gi');
    
    let passiveMatches = 0;
    let match;
    
    // Find -ed passive occurrences
    while ((match = regexPassiveEd.exec(inputText)) !== null) {
      passiveMatches++;
      suggestionsList.push({
        type: 'passive',
        text: match[0],
        index: match.index,
        message: `Passive Voice: "${match[0]}" contains a helping verb and a past participle. Consider rewriting using an active verb for stronger academic impact.`
      });
    }

    // Find irregular past participles passive occurrences
    IRREGULAR_PAST_PARTICIPLES.forEach(pp => {
      const regexPassiveIrreg = new RegExp(`${beVerbs}\\s+(${pp})\\b`, 'gi');
      while ((match = regexPassiveIrreg.exec(inputText)) !== null) {
        passiveMatches++;
        suggestionsList.push({
          type: 'passive',
          text: match[0],
          index: match.index,
          message: `Passive Voice: "${match[0]}" is passive. Try an active subject-verb layout. E.g., change "The book was written by Smith" to "Smith wrote the book."`
        });
      }
    });

    // --- 2. Wordy / Cliche Phrases ---
    let wordyMatches = 0;
    Object.keys(WORDY_DICTIONARY).forEach(phrase => {
      const regexPhrase = new RegExp(`\\b${phrase}\\b`, 'gi');
      while ((match = regexPhrase.exec(inputText)) !== null) {
        wordyMatches++;
        suggestionsList.push({
          type: 'wordy',
          text: match[0],
          index: match.index,
          message: `Wordiness: Replace the bloated phrase "${match[0]}" with "${WORDY_DICTIONARY[phrase]}".`
        });
      }
    });

    // --- 3. Long Sentences (Readability check) ---
    // Split sentences by terminal punctuations: . ? !
    const sentences = inputText.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 0);
    let longSentences = 0;

    sentences.forEach(sentence => {
      const words = sentence.split(/\s+/).filter(w => w.length > 0);
      if (words.length > 30) {
        longSentences++;
        suggestionsList.push({
          type: 'length',
          text: sentence.substring(0, 45) + '...',
          message: `Run-on sentence risk: This sentence contains ${words.length} words. Long sentences run the risk of syntactical failure. Break it up into smaller arguments.`
        });
      }
    });

    // Calculate overall readability category
    let score = 'Excellent';
    if (longSentences > 3) score = 'Dense (Complex)';
    if (longSentences > 5) score = 'Over-elaborated';
    if (sentences.length > 0 && (inputText.split(/\s+/).length / sentences.length) < 12) score = 'Conversational / Simple';

    setMetrics({
      passiveCount: passiveMatches,
      wordyCount: wordyMatches,
      longSentenceCount: longSentences,
      readabilityScore: score,
      suggestions: suggestionsList
    });
  };

  const handleInsertSample = () => {
    setText(
      `Due to the fact that the novel was written during the war, it was decided by the author in order to utilize historical letters. The analysis is conducted by the scholar in the near future because taking into consideration of various factors is very important.`
    );
  };

  return (
    <div style={styles.container} className="fade-in">
      <header style={styles.header}>
        <h1 style={styles.title}>The Rhetoric Sandbox</h1>
        <p style={styles.subtitle}>Paste your abstract, paragraph, or thesis statement to analyze stylistic density and syntax problems.</p>
      </header>

      <div style={styles.splitLayout}>
        {/* Editor Area */}
        <div style={styles.editorContainer}>
          <div style={styles.editorHeader}>
            <div style={styles.editorTitle}>
              <PenTool size={18} style={{ color: '#d4af37' }} />
              <span>Draft Sandbox</span>
            </div>
            <button onClick={handleInsertSample} style={styles.sampleBtn}>
              <Sparkles size={14} />
              Insert Dense Sample
            </button>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Compose or paste your academic writing here... (e.g. 'The paper is written by the student in order to utilize the theory...')"
            style={styles.textarea}
          />

          <div style={styles.wordCount}>
            Words: {text.trim() ? text.trim().split(/\s+/).length : 0} | 
            Sentences: {text.trim() ? text.split(/[.!?]+/).filter(Boolean).length : 0}
          </div>
        </div>

        {/* Feedback Side Panel */}
        <div style={styles.feedbackContainer}>
          <h3 style={styles.panelTitle}>Diagnostic Readings</h3>
          
          <div style={styles.metricsGrid}>
            <div style={{...styles.metricCard, borderColor: metrics.passiveCount > 0 ? '#f59e0b' : 'rgba(255,255,255,0.05)'}}>
              <span style={styles.metricVal}>{metrics.passiveCount}</span>
              <span style={styles.metricLabel}>Passive Voice</span>
            </div>
            <div style={{...styles.metricCard, borderColor: metrics.wordyCount > 0 ? '#ef4444' : 'rgba(255,255,255,0.05)'}}>
              <span style={styles.metricVal}>{metrics.wordyCount}</span>
              <span style={styles.metricLabel}>Wordy Phrases</span>
            </div>
            <div style={{...styles.metricCard, borderColor: metrics.longSentenceCount > 0 ? '#3b82f6' : 'rgba(255,255,255,0.05)'}}>
              <span style={styles.metricVal}>{metrics.longSentenceCount}</span>
              <span style={styles.metricLabel}>Run-on Risk</span>
            </div>
            <div style={styles.metricCard}>
              <span style={{...styles.metricVal, color: '#d4af37', fontSize: '1.1rem', fontWeight: 'bold'}}>{metrics.readabilityScore}</span>
              <span style={styles.metricLabel}>Style Grade</span>
            </div>
          </div>

          <div style={styles.suggestionsList}>
            <h4 style={styles.suggestionsHeader}>
              <Lightbulb size={16} style={{ color: '#d4af37' }} />
              Suggestions ({metrics.suggestions.length})
            </h4>

            {metrics.suggestions.length === 0 ? (
              <div style={styles.emptySuggestions}>
                <CheckCircle size={32} style={{ color: '#10b981', marginBottom: '0.5rem' }} />
                <p>Stylistic metrics are clean. Your arguments display active force and efficiency.</p>
              </div>
            ) : (
              <div style={styles.scrollList}>
                {metrics.suggestions.map((sug, i) => (
                  <div key={i} style={styles.sugCard}>
                    <div style={styles.sugTypeRow}>
                      <span style={{
                        ...styles.sugBadge,
                        background: sug.type === 'passive' ? 'rgba(245,158,11,0.1)' : 
                                    sug.type === 'wordy' ? 'rgba(239,68,68,0.1)' : 'rgba(59,130,246,0.1)',
                        color: sug.type === 'passive' ? '#f59e0b' : 
                               sug.type === 'wordy' ? '#ef4444' : '#3b82f6',
                        border: sug.type === 'passive' ? '1px solid rgba(245,158,11,0.2)' : 
                                sug.type === 'wordy' ? '1px solid rgba(239,68,68,0.2)' : '1px solid rgba(59,130,246,0.2)',
                      }}>
                        {sug.type}
                      </span>
                    </div>
                    <p style={styles.sugMsg}>{sug.message}</p>
                  </div>
                ))}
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
  splitLayout: {
    display: 'grid',
    gridTemplateColumns: '1.6fr 1fr',
    gap: '2rem',
    alignItems: 'stretch',
    '@media (max-width: 900px)': {
      gridTemplateColumns: '1fr',
    }
  },
  editorContainer: {
    background: 'rgba(22, 24, 38, 0.4)',
    border: '1px solid rgba(212, 175, 55, 0.15)',
    borderRadius: '12px',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  editorHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    background: 'rgba(10, 11, 16, 0.6)',
    borderBottom: '1px solid rgba(212, 175, 55, 0.15)',
  },
  editorTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: '600',
    color: '#f3f4f6',
  },
  sampleBtn: {
    background: 'rgba(212, 175, 55, 0.1)',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    color: '#d4af37',
    padding: '0.35rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.8rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.35rem',
    transition: 'background 0.2s',
  },
  textarea: {
    flexGrow: 1,
    minHeight: '380px',
    background: 'transparent',
    border: 'none',
    resize: 'none',
    padding: '1.5rem',
    color: '#e5e7eb',
    fontFamily: 'var(--font-sans)',
    fontSize: '1rem',
    lineHeight: '1.7',
    outline: 'none',
  },
  wordCount: {
    padding: '0.75rem 1.5rem',
    background: 'rgba(10, 11, 16, 0.4)',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    textAlign: 'right',
  },
  feedbackContainer: {
    background: 'rgba(22, 24, 38, 0.65)',
    border: '1px solid rgba(212, 175, 55, 0.15)',
    borderRadius: '12px',
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  panelTitle: {
    fontSize: '1.25rem',
    color: '#f3f4f6',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    paddingBottom: '0.5rem',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '0.85rem',
  },
  metricCard: {
    background: 'rgba(10, 11, 16, 0.5)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    padding: '0.85rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    transition: 'border-color 0.2s',
  },
  metricVal: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#f3f4f6',
    marginBottom: '0.2rem',
  },
  metricLabel: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  suggestionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
    flexGrow: 1,
  },
  suggestionsHeader: {
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#f3f4f6',
    marginBottom: '0.25rem',
  },
  emptySuggestions: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '2.5rem 1rem',
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    background: 'rgba(10, 11, 16, 0.3)',
    borderRadius: '8px',
    border: '1px dashed rgba(255,255,255,0.05)',
  },
  scrollList: {
    maxHeight: '260px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
    paddingRight: '0.25rem',
  },
  sugCard: {
    background: 'rgba(10, 11, 16, 0.4)',
    border: '1px solid rgba(255,255,255,0.05)',
    borderRadius: '6px',
    padding: '0.85rem',
  },
  sugTypeRow: {
    marginBottom: '0.45rem',
  },
  sugBadge: {
    fontSize: '0.7rem',
    padding: '0.15rem 0.45rem',
    borderRadius: '4px',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  sugMsg: {
    fontSize: '0.85rem',
    color: '#d1d5db',
    lineHeight: '1.5',
  }
};
