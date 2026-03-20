import type { Node, Edge } from '@xyflow/react'

export interface CourseNodeData {
  courseID: string
  name: string
  isRoot: boolean
  isExpanded: boolean
  isLoading: boolean
  [key: string]: unknown
}

export type CourseNode = Node<CourseNodeData, 'course'>

export type EdgeKind = 'and' | 'or' | 'postreq'

export interface CourseEdgeData {
  kind: EdgeKind
  [key: string]: unknown
}

export type CourseEdge = Edge<CourseEdgeData>
