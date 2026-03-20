/**
 * Normalize a CMU course ID to the XX-YYY dashed format.
 * The API's prereqRelations uses undashed IDs (e.g. "15112" → "15-112").
 */
export function normalizeID(id: string): string {
  if (id.includes('-')) return id
  if (id.length === 5) return `${id.slice(0, 2)}-${id.slice(2)}`
  return id
}

/** Extract department prefix (first two digits) from a course ID like "15-122". */
export function getDepartmentPrefix(courseID: string): string {
  return courseID.split('-')[0] ?? '00'
}
