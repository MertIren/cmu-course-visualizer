import { useGraphStore } from '../stores/graphStore'
import { useCourse } from '../hooks/useCourse'
import { getDepartmentColor } from '../utils/colors'

export function CoursePanel() {
  const { selectedNodeID, selectNode, setRoot, expandNode, collapseNode, expandedNodes, rootCourseID } =
    useGraphStore()
  const { data: course, isLoading, isError } = useCourse(selectedNodeID)

  if (!selectedNodeID) return null

  const borderColor = getDepartmentColor(selectedNodeID)
  const isExpanded = expandedNodes.has(selectedNodeID)

  return (
    <aside className="course-panel animate-slide-in" style={{ borderTopColor: borderColor }}>
      <div className="panel-header">
        <div>
          <div className="panel-course-id" style={{ color: borderColor }}>
            {selectedNodeID}
          </div>
          {isLoading && <div className="panel-loading">Loading details…</div>}
          {isError && <div className="panel-error">Failed to load</div>}
          {course && <div className="panel-course-name">{course.name}</div>}
        </div>
        <button className="panel-close" onClick={() => selectNode(null)} aria-label="Close">
          ×
        </button>
      </div>

      {course && (
        <div className="panel-body">
          {course.units && (
            <div className="panel-meta-row">
              <span className="meta-label">Units</span>
              <span className="meta-value">{course.units}</span>
            </div>
          )}
          {course.department && (
            <div className="panel-meta-row">
              <span className="meta-label">Dept</span>
              <span className="meta-value">{course.department}</span>
            </div>
          )}

          {course.desc && (
            <div className="panel-section">
              <div className="panel-section-label">Description</div>
              <p className="panel-desc">{course.desc}</p>
            </div>
          )}

          {course.prereqString && (
            <div className="panel-section">
              <div className="panel-section-label">Prerequisites</div>
              <p className="panel-prereq-string">{course.prereqString}</p>
            </div>
          )}

          {course.coreqs.length > 0 && (
            <div className="panel-section">
              <div className="panel-section-label">Corequisites</div>
              <div className="panel-chip-row">
                {course.coreqs.map((id) => (
                  <button
                    key={id}
                    className="chip"
                    onClick={() => setRoot(id)}
                  >
                    {id}
                  </button>
                ))}
              </div>
            </div>
          )}

          {course.crosslisted.filter((id) => id !== selectedNodeID).length > 0 && (
            <div className="panel-section">
              <div className="panel-section-label">Cross-listed</div>
              <div className="panel-chip-row">
                {course.crosslisted
                  .filter((id) => id !== selectedNodeID)
                  .map((id) => (
                    <button key={id} className="chip" onClick={() => setRoot(id)}>
                      {id}
                    </button>
                  ))}
              </div>
            </div>
          )}

          <div className="panel-actions">
            {!isExpanded && (
              <button
                className="btn-action"
                onClick={() => expandNode(selectedNodeID)}
              >
                Expand prerequisites
              </button>
            )}
            {isExpanded && selectedNodeID !== rootCourseID && (
              <button
                className="btn-action btn-secondary"
                onClick={() => collapseNode(selectedNodeID)}
              >
                Collapse prerequisites
              </button>
            )}
            <button
              className="btn-action btn-secondary"
              onClick={() => setRoot(selectedNodeID)}
            >
              Set as root
            </button>
          </div>
        </div>
      )}
    </aside>
  )
}
