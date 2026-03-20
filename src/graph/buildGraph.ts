import type { CourseListItem, RequisiteResponse } from '../api/types'
import { normalizeID } from '../utils/courseId'
import type { CourseEdge, CourseNode, EdgeKind } from './types'

/**
 * Build React Flow nodes and edges from the current graph state.
 *
 * Layout:
 *   - Prerequisite nodes appear above the node that requires them.
 *   - Postrequisite nodes (only from root) appear below.
 *   - Nodes whose requisites haven't been fetched show an "expand" hint.
 *
 * All nodes start at position (0, 0); layout.ts applies dagre positions.
 */
export function buildGraph(
  rootCourseID: string,
  expandedNodes: Set<string>,
  requisitesMap: Map<string, RequisiteResponse>,
  allCoursesMap: Map<string, CourseListItem>,
  loadingNodeIDs: Set<string>,
): { nodes: CourseNode[]; edges: CourseEdge[] } {
  const visibleIDs = new Set<string>()
  const edgeMap = new Map<string, CourseEdge>()

  // Root is always visible
  visibleIDs.add(rootCourseID)

  const rootReqs = requisitesMap.get(rootCourseID)
  if (rootReqs) {
    // Prereq nodes
    rootReqs.prereqs.forEach((id) => visibleIDs.add(id))

    // Postreq nodes (only for root)
    rootReqs.postreqs.forEach((id) => {
      visibleIDs.add(id)
      addEdge(edgeMap, rootCourseID, id, 'postreq')
    })

    // Prereq edges with AND/OR semantics from prereqRelations
    addPrereqEdges(edgeMap, rootReqs, rootCourseID, visibleIDs)
  }

  // For each expanded non-root node, show its prereqs
  for (const nodeID of expandedNodes) {
    if (nodeID === rootCourseID) continue
    const reqs = requisitesMap.get(nodeID)
    if (!reqs) continue

    reqs.prereqs.forEach((id) => visibleIDs.add(id))
    addPrereqEdges(edgeMap, reqs, nodeID, visibleIDs)
  }

  const nodes: CourseNode[] = Array.from(visibleIDs).map((id) => {
    const info = allCoursesMap.get(id)
    return {
      id,
      type: 'course' as const,
      position: { x: 0, y: 0 },
      data: {
        courseID: id,
        name: info?.name ?? id,
        isRoot: id === rootCourseID,
        isExpanded: expandedNodes.has(id),
        isLoading: loadingNodeIDs.has(id),
      },
    }
  })

  return { nodes, edges: Array.from(edgeMap.values()) }
}

/**
 * Parse prereqRelations and create edges for each prerequisite group.
 *
 * prereqRelations is a 2D array:
 *   outer = AND groups (all groups must be satisfied)
 *   inner = OR alternatives within a group (any one suffices)
 */
function addPrereqEdges(
  edgeMap: Map<string, CourseEdge>,
  reqs: RequisiteResponse,
  targetID: string,
  visibleIDs: Set<string>,
): void {
  if (reqs.prereqRelations.length > 0) {
    for (const group of reqs.prereqRelations) {
      const kind: EdgeKind = group.length > 1 ? 'or' : 'and'
      for (const rawID of group) {
        const sourceID = normalizeID(rawID)
        // Only add the edge if the source node is visible; guards against
        // data inconsistencies where prereqRelations references a course not
        // present in the prereqs array (React Flow silently drops orphan edges,
        // but this prevents creating them in the first place).
        if (visibleIDs.has(sourceID)) {
          addEdge(edgeMap, sourceID, targetID, kind)
        }
      }
    }
  } else {
    // Fallback: treat all prereqs as AND if no relation data
    for (const sourceID of reqs.prereqs) {
      addEdge(edgeMap, sourceID, targetID, 'and')
    }
  }
}

function addEdge(
  edgeMap: Map<string, CourseEdge>,
  source: string,
  target: string,
  kind: EdgeKind,
): void {
  const id = `${source}→${target}`
  if (edgeMap.has(id)) return
  edgeMap.set(id, {
    id,
    source,
    target,
    type: edgeTypeForKind(kind),
    data: { kind },
    animated: kind === 'postreq',
  })
}

function edgeTypeForKind(kind: EdgeKind): string {
  if (kind === 'and') return 'andEdge'
  if (kind === 'or') return 'orEdge'
  return 'postreqEdge'
}
