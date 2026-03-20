import { useQuery } from '@tanstack/react-query'
import { getAllCourses } from '../api/courses'
import type { CourseListItem } from '../api/types'

export function useAllCourses() {
  return useQuery<CourseListItem[]>({
    queryKey: ['courses', 'all'],
    queryFn: getAllCourses,
    staleTime: 24 * 60 * 60 * 1000, // 24 hours — mirrors server cache
    gcTime: 24 * 60 * 60 * 1000,
  })
}
