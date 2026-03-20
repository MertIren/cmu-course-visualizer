import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { CourseListItem } from '../api/types'
import { useAllCourses } from '../hooks/useAllCourses'
import { useGraphStore } from '../stores/graphStore'

const MAX_RESULTS = 12

function filterCourses(courses: CourseListItem[], query: string): CourseListItem[] {
  const q = query.toLowerCase().trim()
  if (!q) return []
  return courses
    .filter(
      (c) =>
        c.courseID.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q),
    )
    .slice(0, MAX_RESULTS)
}

export function SearchBar() {
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(-1)
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const { data: allCourses, isLoading } = useAllCourses()
  const setRoot = useGraphStore((s) => s.setRoot)

  const results = allCourses ? filterCourses(allCourses, query) : []

  useEffect(() => {
    setActiveIdx(-1)
  }, [query])

  // Focus search on '/' keypress
  useEffect(() => {
    const handler = (e: globalThis.KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  function selectCourse(course: CourseListItem) {
    setRoot(course.courseID)
    setQuery('')
    setOpen(false)
    inputRef.current?.blur()
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!open || results.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx((i) => Math.max(i - 1, -1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const target = activeIdx >= 0 ? results[activeIdx] : results[0]
      if (target) selectCourse(target)
    } else if (e.key === 'Escape') {
      setOpen(false)
      setQuery('')
      inputRef.current?.blur()
    }
  }

  return (
    <div className="search-container">
      <div className="search-input-wrap">
        <span className="search-icon">⌕</span>
        <input
          ref={inputRef}
          type="text"
          placeholder={isLoading ? 'Loading courses…' : 'Search courses  —  press /'}
          value={query}
          disabled={isLoading}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(e.target.value.length > 0)
          }}
          onFocus={() => query.length > 0 && setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={handleKeyDown}
          className="search-input"
          autoComplete="off"
          spellCheck={false}
        />
        {query && (
          <button
            className="search-clear"
            onClick={() => { setQuery(''); setOpen(false) }}
          >
            ×
          </button>
        )}
      </div>

      {open && results.length > 0 && (
        <ul className="search-results" role="listbox">
          {results.map((course, idx) => (
            <li
              key={course.courseID}
              role="option"
              aria-selected={idx === activeIdx}
              className={`search-result-item ${idx === activeIdx ? 'active' : ''}`}
              onMouseDown={() => selectCourse(course)}
            >
              <span className="result-id">{course.courseID}</span>
              <span className="result-name">{course.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
