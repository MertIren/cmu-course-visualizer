import { useQuery } from '@tanstack/react-query'
import { getCourse } from '../api/courses'
import type { Course } from '../api/types'

export function useCourse(courseID: string | null) {
  return useQuery<Course>({
    queryKey: ['course', courseID],
    queryFn: () => getCourse(courseID!),
    enabled: courseID !== null,
    staleTime: Infinity,
    gcTime: 30 * 60 * 1000,
  })
}
