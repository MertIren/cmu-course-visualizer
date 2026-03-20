import { SearchBar } from './SearchBar'
import { useGraphStore } from '../stores/graphStore'

export function Header() {
  const { rootCourseID, reset } = useGraphStore()

  return (
    <header className="app-header">
      <div className="header-brand">
        <span className="brand-mark">◈</span>
        <span className="brand-name">
          CMU <span className="brand-accent">Course Graph</span>
        </span>
      </div>

      <div className="header-search">
        <SearchBar />
      </div>

      <div className="header-right">
        {rootCourseID && (
          <button className="btn-reset" onClick={reset}>
            ← New search
          </button>
        )}
        <a
          href="https://github.com/ScottyLabs/cmucourses"
          target="_blank"
          rel="noopener noreferrer"
          className="header-link"
        >
          Data source
        </a>
      </div>
    </header>
  )
}
