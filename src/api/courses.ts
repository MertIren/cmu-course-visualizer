import { apiFetch } from './client'
import type { Course, CourseListItem, RequisiteResponse } from './types'

export function getAllCourses(): Promise<CourseListItem[]> {
  return apiFetch<CourseListItem[]>('/courses/all')
}

export function getCourse(courseID: string): Promise<Course> {
  return apiFetch<Course>(`/course/${encodeURIComponent(courseID)}`)
}

export function getRequisites(courseID: string): Promise<RequisiteResponse> {
  return apiFetch<RequisiteResponse>(`/courses/requisites/${encodeURIComponent(courseID)}`)
}
