import { Handle, Position } from '@xyflow/react'
import type { NodeProps } from '@xyflow/react'
import { getDepartmentColor } from '../utils/colors'
import type { CourseNodeData } from '../graph/types'

export function CourseNode({ data, selected }: NodeProps) {
  const { courseID, name, isRoot, isExpanded, isLoading } = data as CourseNodeData
  const borderColor = getDepartmentColor(courseID)

  const classes = [
    'course-node',
    isRoot ? 'is-root' : '',
    selected ? 'is-selected' : '',
    isLoading ? 'is-loading' : '',
    isExpanded ? 'is-expanded' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} style={{ borderLeftColor: borderColor }}>
      <Handle
        type="target"
        position={Position.Top}
        style={{ background: borderColor, border: 'none', width: 6, height: 6 }}
      />

      <div className="course-node-dept" style={{ color: borderColor }}>
        {courseID.split('-')[0]}
      </div>
      <div className="course-node-id">{courseID}</div>
      <div className={`course-node-name${isLoading ? ' is-loading' : ''}`}>{name}</div>

      {!isExpanded && !isLoading && (
        <div className="course-node-hint">dbl-click to expand</div>
      )}
      {isLoading && <div className="course-node-hint">loading…</div>}

      <Handle
        type="source"
        position={Position.Bottom}
        style={{ background: borderColor, border: 'none', width: 6, height: 6 }}
      />
    </div>
  )
}
