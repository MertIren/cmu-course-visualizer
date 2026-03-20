import { useGraphStore } from '../stores/graphStore'

const SUGGESTIONS = [
  { id: '15-122', label: 'Principles of Imperative Computation' },
  { id: '15-251', label: 'Great Theoretical Ideas in CS' },
  { id: '21-127', label: 'Concepts of Mathematics' },
  { id: '10-301', label: 'Introduction to Machine Learning' },
  { id: '18-213', label: 'Introduction to Computer Systems' },
]

export function EmptyState() {
  const setRoot = useGraphStore((s) => s.setRoot)

  return (
    <div className="empty-state">
      <div className="empty-glyph">◈</div>
      <h1 className="empty-title">Course Dependency Graph</h1>
      <p className="empty-subtitle">
        Search for a CMU course to explore its prerequisite chain
      </p>

      <div className="empty-suggestions">
        <div className="suggestions-label">Try one of these</div>
        <div className="suggestions-grid">
          {SUGGESTIONS.map((s) => (
            <button
              key={s.id}
              className="suggestion-chip"
              onClick={() => setRoot(s.id)}
            >
              <span className="suggestion-id">{s.id}</span>
              <span className="suggestion-name">{s.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
