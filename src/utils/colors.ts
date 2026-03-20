import { getDepartmentPrefix } from './courseId'

/**
 * Maps CMU department number prefixes to distinct accent colors.
 * These are used as left-border colors on course nodes.
 */
const DEPARTMENT_COLORS: Record<string, string> = {
  '02': '#34D399', // Biology            — emerald
  '03': '#A78BFA', // Computational Bio  — violet
  '05': '#F472B6', // HCII               — pink
  '07': '#38BDF8', // Psychology (Bio)   — sky
  '09': '#2DD4BF', // Chemistry          — teal
  '10': '#60A5FA', // Machine Learning   — blue
  '11': '#818CF8', // Language Tech      — indigo
  '15': '#5B8FF9', // Computer Science   — cornflower blue
  '16': '#34D399', // Robotics           — emerald
  '17': '#6EE7B7', // Software Eng.      — mint
  '18': '#A78BFA', // ECE                — violet
  '21': '#FB923C', // Mathematics        — orange
  '33': '#FBBF24', // Physics            — amber
  '36': '#F87171', // Statistics         — red-light
  '45': '#C084FC', // Economics          — purple
  '67': '#4ADE80', // Social Sciences    — green
  '73': '#FCD34D', // History            — yellow
  '76': '#F97316', // Rhetoric           — orange-dark
  '79': '#E879F9', // Policy             — fuchsia
  '80': '#94A3B8', // Philosophy         — slate
  '82': '#A3E635', // Liberal Arts       — lime
  '85': '#FB7185', // Psychology         — rose
  '99': '#64748B', // Interdisciplinary  — slate-muted
}

const FALLBACK_COLOR = '#64748B' // slate for unknown departments

export function getDepartmentColor(courseID: string): string {
  const prefix = getDepartmentPrefix(courseID)
  return DEPARTMENT_COLORS[prefix] ?? FALLBACK_COLOR
}
