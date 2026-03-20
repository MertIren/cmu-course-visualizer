import { useQueries } from '@tanstack/react-query'
import { useMemo } from 'react'
import { getRequisites } from '../api/courses'
import type { CourseListItem, RequisiteResponse } from '../api/types'
import { buildGraph } from '../graph/buildGraph'
import { applyDagreLayout } from '../graph/layout'
import { useGraphStore } from '../stores/graphStore'
import { useAllCourses } from './useAllCourses'

/**
 * Orchestrates data fetching and graph building from the current store state.
 *
 * Uses React Query's useQueries to fetch requisites for the root course and all
 * expanded nodes simultaneously, with automatic deduplication and caching.
 */
export function useGraphData() {
  const { rootCourseID, expandedNodes } = useGraphStore()
  const { data: allCourses } = useAllCourses()

  const allCoursesMap = useMemo<Map<string, CourseListItem>>(() => {
    const map = new Map<string, CourseListItem>()
    allCourses?.forEach((c) => map.set(c.courseID, c))
    return map
  }, [allCourses])

  // Collect all course IDs that need their requisites fetched
  const queryIDs = useMemo<string[]>(() => {
    if (!rootCourseID) return []
    const ids = new Set([rootCourseID, ...expandedNodes])
    return Array.from(ids)
  }, [rootCourseID, expandedNodes])

  const results = useQueries({
    queries: queryIDs.map((id) => ({
      queryKey: ['requisites', id],
      queryFn: () => getRequisites(id),
      staleTime: Infinity,
      gcTime: 30 * 60 * 1000,
      enabled: !!rootCourseID,
    })),
  })

  const { requisitesMap, loadingNodeIDs } = useMemo(() => {
    const reqMap = new Map<string, RequisiteResponse>()
    const loadingIDs = new Set<string>()

    queryIDs.forEach((id, i) => {
      const result = results[i]
      if (result?.data) {
        reqMap.set(id, result.data)
      }
      if (result?.isLoading || result?.isFetching) {
        loadingIDs.add(id)
      }
    })

    return { requisitesMap: reqMap, loadingNodeIDs: loadingIDs }
  }, [results, queryIDs])

  const { nodes: rawNodes, edges } = useMemo(() => {
    if (!rootCourseID) return { nodes: [], edges: [] }
    return buildGraph(rootCourseID, expandedNodes, requisitesMap, allCoursesMap, loadingNodeIDs)
  }, [rootCourseID, expandedNodes, requisitesMap, allCoursesMap, loadingNodeIDs])

  const nodes = useMemo(() => applyDagreLayout(rawNodes, edges), [rawNodes, edges])

  return {
    nodes,
    edges,
    isInitialLoading: loadingNodeIDs.has(rootCourseID ?? ''),
  }
}
