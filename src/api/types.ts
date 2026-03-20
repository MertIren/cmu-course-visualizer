export interface CourseListItem {
  courseID: string
  name: string
  id: string
}

export interface Course {
  id: string
  courseID: string
  name: string
  department: string
  desc: string
  units: string
  prereqs: string[]
  prereqString: string
  coreqs: string[]
  crosslisted: string[]
}

/**
 * Response from /courses/requisites/:courseID
 * prereqRelations: outer = AND groups, inner = OR alternatives.
 *   IDs here are undashed (e.g. "15112" instead of "15-122").
 * prereqs: dashed IDs of direct prerequisites.
 * postreqs: dashed IDs of courses that require this course.
 */
export interface RequisiteResponse {
  prereqs: string[]
  prereqRelations: string[][]
  postreqs: string[]
}
