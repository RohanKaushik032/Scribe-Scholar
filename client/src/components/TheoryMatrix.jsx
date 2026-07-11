import React, { useState } from 'react';
import { BookOpen, User, Key, HelpCircle, Layers } from 'lucide-react';

const THEORIES = [
  {
    id: 'marxism',
    title: 'Marxist Criticism',
    tenet: 'Literature reflects and reinforces economic class struggles, base-superstructure relations, and capitalist ideologies.',
    keyTerms: ['Base & Superstructure', 'Commodification', 'False Consciousness', 'Hegemony', 'Reification'],
    thinkers: ['Karl Marx', 'Louis Althusser', 'Terry Eagleton', 'Fredric Jameson'],
    application: 'Analyze how characters are defined by their relationship to labor and capital. Examine whether the text justifies class stratification or exposes the exploitation of the proletariat by the bourgeoisie.'
  },
  {
    id: 'feminism',
    title: 'Feminist & Queer Theory',
    tenet: 'Textual structures expose patriarchal domination, gender binaries, female agency, and the social construction of sexuality.',
    keyTerms: ['Patriarchy', 'Phallogocentrism', 'Gynocriticism', 'Heteronormativity', 'Gender Performativity'],
    thinkers: ['Simone de Beauvoir', 'Virginia Woolf', 'Judith Butler', 'Sandra Gilbert'],
    application: 'Identify the representation of gender roles. Does the text silence female voices, or does it subvert traditional masculine paradigms? Explore how queer subtexts dismantle normative representations of desire.'
  },
  {
    id: 'postcolonial',
    title: 'Postcolonial Criticism',
    tenet: 'Analyzes the legacy of colonial expansion, imperialism, and the complex psychological relationships between colonizer and colonized.',
    keyTerms: ['Othering', 'Subalternity', 'Hybridity', 'Mimicry', 'Double Consciousness'],
    thinkers: ['Edward Said', 'Frantz Fanon', 'Gayatri Spivak', 'Homi Bhabha'],
    application: 'Deconstruct how colonial powers portray non-Western characters as "exotic" or "savage" (Othering). Examine how colonized subjects resist imperial dominance through hybrid identities or language appropriation.'
  },
  {
    id: 'psychoanalysis',
    title: 'Psychoanalytic Criticism',
    tenet: 'Views literary texts as manifestations of secret desires, fears, anxieties, and the unconscious mind of characters or authors.',
    keyTerms: ['The Unconscious', 'Repression', 'Oedipal Complex', 'Id, Ego, Superego', 'Mirror Stage'],
    thinkers: ['Sigmund Freud', 'Jacques Lacan', 'Carl Jung', 'Julia Kristeva'],
    application: 'Decode characters\' irrational actions as defense mechanisms against repressed trauma. Look for symbolic representations of maternal/paternal struggles or Lacanian desires that cannot be put into words.'
  },
  {
    id: 'deconstruction',
    title: 'Deconstruction & Post-Structuralism',
    tenet: 'Argues that language is inherently unstable and that texts contain irresolvable internal contradictions that undermine any singular, unified meaning.',
    keyTerms: ['Différance', 'Aporia', 'Logocentrism', 'Binary Oppositions', 'Death of the Author'],
    thinkers: ['Jacques Derrida', 'Michel Foucault', 'Roland Barthes', 'Paul de Man'],
    application: 'Locate central binary hierarchies (e.g., Nature vs. Culture, Speech vs. Writing) and show how the text actively breaks its own binary structures, arriving at an interpretive impasse (Aporia).'
  }
];

export default function TheoryMatrix() {
  const [selectedTheory, setSelectedTheory] = useState(THEORIES[0]);

  return (
    <div style={styles.container} className="fade-in">
      <header style={styles.header}>
        <h1 style={styles.title}>Critical Theory Matrix</h1>
        <p style={styles.subtitle}>An interactive guide to the major interpretive frameworks used in graduate literary analysis.</p>
      </header>

      <div style={styles.layout}>
        {/* Navigation Sidebar */}
        <div style={styles.sidebar}>
          {THEORIES.map((theory) => (
            <button
              key={theory.id}
              onClick={() => setSelectedTheory(theory)}
              style={{
                ...styles.theoryTab,
                borderLeft: selectedTheory.id === theory.id ? '3px solid #d4af37' : '3px solid transparent',
                background: selectedTheory.id === theory.id ? 'rgba(212, 175, 55, 0.08)' : 'transparent',
                color: selectedTheory.id === theory.id ? '#d4af37' : 'var(--text-secondary)'
              }}
            >
              <BookOpen size={16} />
              <span style={styles.tabText}>{theory.title}</span>
            </button>
          ))}
        </div>

        {/* Detailed Pane */}
        <div style={styles.detailPane} className="glass-card">
          <div style={styles.paneHeader}>
            <Layers size={22} style={{ color: '#d4af37' }} />
            <h2 style={styles.theoryTitle}>{selectedTheory.title}</h2>
          </div>

          <div style={styles.section}>
            <h4 style={styles.sectionLabel}>
              <HelpCircle size={14} style={{ color: '#d4af37' }} /> Core Tenet
            </h4>
            <p style={styles.tenetText}>{selectedTheory.tenet}</p>
          </div>

          <div style={styles.gridSection}>
            <div style={styles.block}>
              <h4 style={styles.sectionLabel}>
                <Key size={14} style={{ color: '#d4af37' }} /> Critical Concepts
              </h4>
              <div style={styles.keywords}>
                {selectedTheory.keyTerms.map((term, i) => (
                  <span key={i} style={styles.tag}>{term}</span>
                ))}
              </div>
            </div>

            <div style={styles.block}>
              <h4 style={styles.sectionLabel}>
                <User size={14} style={{ color: '#d4af37' }} /> Key Theorists
              </h4>
              <div style={styles.theorists}>
                {selectedTheory.thinkers.map((thinker, i) => (
                  <span key={i} style={styles.thinkerName}>{thinker}</span>
                ))}
              </div>
            </div>
          </div>

          <div style={styles.divider} />

          <div style={styles.section}>
            <h4 style={styles.sectionLabel}>
              <BookOpen size={14} style={{ color: '#d4af37' }} /> Hermeneutic Application (How to Write)
            </h4>
            <p style={styles.appText}>{selectedTheory.application}</p>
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
  layout: {
    display: 'grid',
    gridTemplateColumns: '280px 1fr',
    gap: '2rem',
    alignItems: 'start',
    '@media (max-width: 800px)': {
      gridTemplateColumns: '1fr',
    }
  },
  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    background: 'rgba(22, 24, 38, 0.4)',
    padding: '0.85rem',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  theoryTab: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '1rem',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    textAlign: 'left',
    fontFamily: 'var(--font-serif)',
    fontSize: '0.95rem',
    fontWeight: '600',
    transition: 'all 0.2s',
  },
  tabText: {
    letterSpacing: '0.02em',
  },
  detailPane: {
    background: 'rgba(22, 24, 38, 0.7)',
    minHeight: '400px',
  },
  paneHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '1.5rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    paddingBottom: '1rem',
  },
  theoryTitle: {
    fontSize: '1.75rem',
    color: '#f3f4f6',
  },
  section: {
    marginBottom: '1.5rem',
  },
  sectionLabel: {
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    color: '#d4af37',
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    marginBottom: '0.5rem',
    letterSpacing: '0.08em',
  },
  tenetText: {
    fontSize: '1.1rem',
    color: '#f3f4f6',
    lineHeight: '1.6',
    fontStyle: 'italic',
  },
  gridSection: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: '1.5rem',
    marginBottom: '1.5rem',
    '@media (max-width: 600px)': {
      gridTemplateColumns: '1fr',
    }
  },
  block: {
    background: 'rgba(10, 11, 16, 0.4)',
    border: '1px solid rgba(255, 255, 255, 0.03)',
    borderRadius: '8px',
    padding: '1.25rem',
  },
  keywords: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.45rem',
    marginTop: '0.5rem',
  },
  tag: {
    background: 'rgba(212, 175, 55, 0.08)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    color: '#d4af37',
    padding: '0.2rem 0.5rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  theorists: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
    marginTop: '0.5rem',
  },
  thinkerName: {
    color: '#e5e7eb',
    fontSize: '0.9rem',
    fontWeight: '500',
  },
  divider: {
    height: '1px',
    background: 'rgba(255, 255, 255, 0.05)',
    margin: '1.5rem 0',
  },
  appText: {
    color: '#d1d5db',
    fontSize: '1rem',
    lineHeight: '1.7',
  }
};
