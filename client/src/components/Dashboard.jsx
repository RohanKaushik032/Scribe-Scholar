import React, { useState } from 'react';
import { Search, Bookmark, BookmarkCheck, BookOpen, Volume2, Award, ArrowUpRight, BookOpenCheck } from 'lucide-react';


const TIPS_DATA = [
  // --- ACADEMIC WRITING ---
  {
    id: 'w1',
    category: 'writing',
    badge: 'Thesis Crafting',
    title: 'Constructing the Debatable Thesis',
    summary: 'An MA-level thesis statement must be contentious, analytical, and tightly scoped.',
    details: 'Avoid writing descriptive summaries (e.g., "Shakespeare uses imagery of decay in Hamlet"). Instead, build a thesis that synthesizes style and ideological critique: "Through the persistent imagery of corporeal decay in Hamlet, Shakespeare critiques the moral putrefaction of the Elizabethan political transition, arguing that institutional corruption inevitably destroys the private self." A strong thesis should answer the question: "So what? Why does this structural device matter?"',
    author: 'Prof. Evelyn Sinclair'
  },
  {
    id: 'w2',
    category: 'writing',
    badge: 'Syntactic Variety',
    title: 'The Rhetorical Power of Periodic Sentences',
    summary: 'Control the cadence of your argument by postponing the main clause to build tension.',
    details: 'A periodic sentence places the main point or independent clause at the very end. For example, instead of: "The post-colonial novel challenges Western canonical authority by exposing language limits," write: "By exposing the limits of colonial language, and by dismantling the chronological structures of traditional realism, the post-colonial novel challenges Western canonical authority." This delay creates dramatic weight and showcases complex cognitive synthesis suitable for literary arguments.',
    author: 'Dr. Helen Vance'
  },
  {
    id: 'w3',
    category: 'writing',
    badge: 'Stylistic Prose',
    title: 'Dismantling Nominalization (The Smothered Verb)',
    summary: 'Improve clarity by replacing nouns created from verbs with active, muscular verbs.',
    details: 'Nominalization occurs when verbs are turned into heavy nouns, which slows down prose. Avoid: "The critic made an exploration of the text which led to the creation of a new framework." Prefer: "The critic explored the text and created a new framework." Replace words ending in -tion, -ment, and -ance with their active verb counterparts to restore speed and muscular energy to your academic writing.',
    author: 'Aethelgard Rhetoric Council'
  },

  // --- SPEAKING & ELOCUTION ---
  {
    id: 's1',
    category: 'speaking',
    badge: 'Phonetics',
    title: 'Rhythmic Cadence & Pitch Accentuations',
    summary: 'Master the English stress-timed rhythm to deliver presentations with natural authority.',
    details: 'Unlike syllable-timed languages (like French or Spanish), English is a stress-timed language. Only content words (nouns, verbs, adjectives) are emphasized, while function words (pronouns, prepositions, articles) are compressed and spoken rapidly. Practice sliding through unstressed syllables to hit the stressed beats. For seminar presentations, drop your pitch at the end of key arguments to project intellectual gravity rather than letting your tone rise in uncertainty.',
    author: 'Prof. Charles Bradley'
  },
  {
    id: 's2',
    category: 'speaking',
    badge: 'Rhetoric',
    title: 'Integrating Aristotelian Modes of Persuasion',
    summary: 'Deliver oral defenses by balancing academic credibility, logic, and emotional resonance.',
    details: 'When presenting research in front of a panel: Establish Ethos immediately by referencing your exhaustive engagement with contemporary literature. Ground your argument in Logos by outlining a clear, logical thread from methodology to text analysis. Finally, leverage Pathos by revealing the philosophical or human stakes of your topic—why this research matters in our current historical moment.',
    author: 'Rhetoric Laboratory'
  },
  {
    id: 's3',
    category: 'speaking',
    badge: 'Seminar Presence',
    title: 'The Art of the Deliberate Silence',
    summary: 'Eliminate conversational fillers like "um" and "like" by replacing them with strategic pauses.',
    details: 'Conversational filler is often a mechanism to prevent interruption. However, in academic debate, silences convey control. When transitioning between ideas or asked a challenging question, close your lips and pause for 2 seconds. The silence acts as a natural paragraph break, signaling to your audience that your next sentence is highly considered, rather than reactive.',
    author: 'Dr. Helen Vance'
  },

  // --- ADVANCED VOCABULARY ---
  {
    id: 'v1',
    category: 'vocabulary',
    badge: 'Epistemology',
    title: 'Epistemological vs. Ontological',
    summary: 'Distinguish between the theory of knowledge and the theory of being.',
    details: 'Epistemological concerns how we *know* something (methods, validation, limits of knowledge), while Ontological concerns the nature of *being* or existence. In literary analysis, write: "The detective novel stages an epistemological crisis as the narrator struggles to verify clues," versus "The gothic castle functions as an ontological threat, collapsing the boundary between life and death."',
    author: 'Prof. Evelyn Sinclair'
  },
  {
    id: 'v2',
    category: 'vocabulary',
    badge: 'Methodology',
    title: 'Hermeneutics of Suspicion',
    summary: 'A critical reading method that seeks to uncover hidden ideologies and subtexts.',
    details: 'Coined by Paul Ricœur, the "hermeneutics of suspicion" is a method of interpretation where the critic reads against the grain of the text. Rather than accepting the narrative at face value, you assume the text is actively masking contradictions, power dynamics, or repressed desires (e.g., applying Marxist or Psychoanalytic critique to expose capitalist or unconscious biases).',
    author: 'Dr. Charles Bradley'
  },
  {
    id: 'v3',
    category: 'vocabulary',
    badge: 'Philosophy',
    title: 'Aporetic impasses in Texts',
    summary: 'Applying "aporia" to identify points of irresolvable internal contradiction.',
    details: 'An aporetic state is a logical impasse or puzzle. In Deconstruction theory, finding an "aporia" means locating a moment in the text where its central binary system collapses under its own logic. Example usage: "The poem reaches an aporetic threshold where its praise of imperial virtue is undermined by its representation of war\'s futility."',
    author: 'Aethelgard Rhetoric Council'
  },
  
  // --- COMPETITIVE PREP ---
  {
    id: 'c1',
    category: 'competitive',
    badge: 'UGC NET / GATE',
    title: 'Literary Chronology & Periodization',
    summary: 'Master key milestones in English literature history from the Anglo-Saxon period to Postmodernism.',
    details: 'For competitive exams like UGC NET, GATE, or GRE Literature, chronology is highly tested. Memorize chronological clusters:\n\n1. Anglo-Saxon (450–1066)\n2. Middle English (1066–1500)\n3. Renaissance (1500–1660, including Elizabethan/Jacobean)\n4. Neoclassical (1660–1798)\n5. Romantic (1798–1837)\n6. Victorian (1837–1901)\n7. Modern (1901–1945)\n8. Postmodern (1945–Present)\n\nPractice pairing authors with their contemporaries to identify historical anomalies in multiple-choice questions.',
    author: 'Prof. Evelyn Sinclair'
  },
  {
    id: 'c2',
    category: 'competitive',
    badge: 'GRE / GMAT Verbal',
    title: 'Reading Comprehension: Spotting Pivotal Words',
    summary: 'Boost your speed by scanning for structural transition words that alter narrative direction.',
    details: 'Competitive verbal tests don\'t check memorization; they measure your speed in extracting authorial stance. Focus on transitional pivots:\n\n- Contrast (yet, but, however, nevertheless, conversely, notwithstanding) indicates a shift in perspective.\n- Support (furthermore, in addition, moreover, similarly) signals expansion.\n- Concession (although, while, despite) prepares you for a main counter-argument.\n\nIf a question asks for the author\'s primary thesis, look immediately following the final contrast pivot.',
    author: 'Dr. Helen Vance'
  },
  {
    id: 'c3',
    category: 'competitive',
    badge: 'Competitive Grammar',
    title: 'Subject-Verb Agreement and Compound Subjects',
    summary: 'Learn strict syntactical rules for compound subjects joined by correlative conjunctions.',
    details: 'Error-spotting questions frequently test noun junctions.\n\nRule 1: When subjects are joined by "either... or" or "neither... nor", the verb agrees with the subject closest to it. Example: "Neither the professor nor the students were present."\n\nRule 2: Subject words joined by "as well as", "along with", "in addition to", or "together with" do not alter the number of the subject. Example: "The director, along with his assistants, is attending the seminar." (singular verb).',
    author: 'Aethelgard Rhetoric Council'
  },
  {
    id: 'c4',
    category: 'competitive',
    badge: 'Precis Writing',
    title: 'Structuring Precis for Administrative English',
    summary: 'Learn how to summarize dense, descriptive texts to one-third of their original length.',
    details: 'Precis writing tests your capacity for information density in civil service exams. Write in your own words, using a formal third-person narrative.\n\nSteps:\n1. Read the text to identify the central argument.\n2. Count words and divide by 3.\n3. Strip all analogies, decorative adjectives, rhetorical questions, and illustrations.\n4. Use concise periodic sentences.\n\nAvoid structures like: "The author is trying to explain that...". Write directly: "The text argues that..."',
    author: 'Rhetoric Laboratory'
  }
];

export default function Dashboard({ user, bookmarks = [], onToggleBookmark, onOpenAuth }) {
  const [activeSubTab, setActiveSubTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTip, setSelectedTip] = useState(null);

  const filteredTips = TIPS_DATA.filter(tip => {
    const matchesTab = activeSubTab === 'all' || tip.category === activeSubTab;
    const matchesSearch = 
      tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.badge.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div style={styles.container} className="fade-in">
      <header style={styles.header}>
        <h1 style={styles.title}>The Scholar's Hub</h1>
        <p style={styles.subtitle}>Curated rhetorical instructions, methods, and insights for advanced English studies</p>
      </header>

      {/* Search and Filters */}
      <div style={styles.filterBar}>
        <div style={styles.searchContainer}>
          <Search size={18} style={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search keywords, concepts, or guides..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        <div style={styles.tabsContainer}>
          <button 
            onClick={() => setActiveSubTab('all')} 
            className={`tab-btn ${activeSubTab === 'all' ? 'active' : ''}`}
          >
            All Insights
          </button>
          <button 
            onClick={() => setActiveSubTab('writing')} 
            className={`tab-btn ${activeSubTab === 'writing' ? 'active' : ''}`}
          >
            <BookOpen size={16} style={styles.tabIcon} /> Writing Craft
          </button>
          <button 
            onClick={() => setActiveSubTab('speaking')} 
            className={`tab-btn ${activeSubTab === 'speaking' ? 'active' : ''}`}
          >
            <Volume2 size={16} style={styles.tabIcon} /> Elocution
          </button>
           <button 
            onClick={() => setActiveSubTab('vocabulary')} 
            className={`tab-btn ${activeSubTab === 'vocabulary' ? 'active' : ''}`}
          >
            <Award size={16} style={styles.tabIcon} /> Vocabulary
          </button>
          <button 
            onClick={() => setActiveSubTab('competitive')} 
            className={`tab-btn ${activeSubTab === 'competitive' ? 'active' : ''}`}
          >
            <BookOpenCheck size={16} style={styles.tabIcon} /> Competitive Prep
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div style={styles.grid}>
        {filteredTips.map((tip) => {
          const isBookmarked = bookmarks.includes(tip.id);
          return (
            <div key={tip.id} className="glass-card" style={styles.card}>
              <div style={styles.cardHeader}>
                <span style={styles.badge}>{tip.badge}</span>
                <button
                  onClick={() => user ? onToggleBookmark(tip.id) : onOpenAuth()}
                  style={styles.bookmarkBtn}
                  title={user ? (isBookmarked ? 'Remove Bookmark' : 'Bookmark Tip') : 'Sign in to bookmark'}
                >
                  {isBookmarked ? (
                    <BookmarkCheck size={18} style={{ color: '#d4af37' }} />
                  ) : (
                    <Bookmark size={18} style={{ color: 'var(--text-secondary)' }} />
                  )}
                </button>
              </div>

              <h3 style={styles.cardTitle}>{tip.title}</h3>
              <p style={styles.cardSummary}>{tip.summary}</p>
              
              <div style={styles.cardFooter}>
                <span style={styles.author}>{tip.author}</span>
                <button 
                  onClick={() => setSelectedTip(tip)} 
                  style={styles.readMoreBtn}
                >
                  Examine Insight
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanded Modal */}
      {selectedTip && (
        <div style={styles.overlay} onClick={() => setSelectedTip(null)}>
          <div 
            style={styles.expandedCard} 
            className="glass-card fade-in" 
            onClick={(e) => e.stopPropagation()}
          >
            <span style={styles.badge}>{selectedTip.badge}</span>
            <h2 style={styles.expandedTitle}>{selectedTip.title}</h2>
            <div style={styles.divider} />
            <p style={styles.expandedBody}>{selectedTip.details}</p>
            <div style={styles.expandedFooter}>
              <span style={styles.author}>Instructed by {selectedTip.author}</span>
              <button 
                onClick={() => setSelectedTip(null)} 
                className="btn btn-secondary"
              >
                Close Examination
              </button>
            </div>
          </div>
        </div>
      )}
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
  filterBar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    marginBottom: '2rem',
    background: 'rgba(22, 24, 38, 0.4)',
    padding: '1rem',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  searchContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: '1.25rem',
    color: '#d4af37',
    opacity: 0.8,
  },
  searchInput: {
    width: '100%',
    padding: '0.85rem 1.25rem 0.85rem 3.25rem',
    background: 'rgba(10, 11, 16, 0.75)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    borderRadius: '8px',
    color: '#f3f4f6',
    fontFamily: 'var(--font-sans)',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  tabsContainer: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
  },
  tabIcon: {
    marginRight: '0.35rem',
    verticalAlign: 'middle',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '220px',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.85rem',
  },
  badge: {
    background: 'rgba(212, 175, 55, 0.1)',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    color: '#d4af37',
    fontSize: '0.75rem',
    padding: '0.2rem 0.6rem',
    borderRadius: '4px',
    fontFamily: 'var(--font-sans)',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  bookmarkBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '0.2rem',
  },
  cardTitle: {
    fontSize: '1.25rem',
    marginBottom: '0.75rem',
    lineHeight: '1.3',
  },
  cardSummary: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    marginBottom: '1.5rem',
    flexGrow: 1,
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '1rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
  },
  author: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    fontStyle: 'italic',
  },
  readMoreBtn: {
    background: 'none',
    border: 'none',
    color: '#d4af37',
    fontSize: '0.85rem',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    transition: 'color 0.2s',
  },
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(5, 5, 8, 0.75)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1.5rem',
    backdropFilter: 'blur(8px)',
  },
  expandedCard: {
    maxWidth: '650px',
    width: '100%',
    background: 'rgba(22, 24, 38, 0.95)',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    padding: '2.5rem',
    maxHeight: '85vh',
    overflowY: 'auto',
    borderRadius: '12px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
  },
  expandedTitle: {
    fontSize: '1.85rem',
    marginTop: '0.75rem',
    marginBottom: '1rem',
  },
  divider: {
    height: '1px',
    background: 'linear-gradient(90deg, rgba(212,175,55,0.4) 0%, transparent 100%)',
    marginBottom: '1.5rem',
  },
  expandedBody: {
    fontSize: '1.05rem',
    color: '#e5e7eb',
    lineHeight: '1.7',
    whiteSpace: 'pre-line',
    marginBottom: '2rem',
  },
  expandedFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  }
};
