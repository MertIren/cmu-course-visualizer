import { describe, it, expect } from 'vitest'
import { normalizeID, getDepartmentPrefix } from '../utils/courseId'
import { buildGraph } from '../graph/buildGraph'
import type { CourseListItem, RequisiteResponse } from '../api/types'

describe('normalizeID', () => {
  it('leaves already-dashed IDs unchanged', () => {
    expect(normalizeID('15-122')).toBe('15-122')
    expect(normalizeID('21-127')).toBe('21-127')
  })

  it('inserts dash at index 2 for 5-char IDs', () => {
    expect(normalizeID('15122')).toBe('15-122')
    expect(normalizeID('02120')).toBe('02-120')
    expect(normalizeID('21127')).toBe('21-127')
  })

  it('passes through unrecognized formats unchanged', () => {
    expect(normalizeID('abc')).toBe('abc')
  })
})

describe('getDepartmentPrefix', () => {
  it('extracts the prefix before the dash', () => {
    expect(getDepartmentPrefix('15-122')).toBe('15')
    expect(getDepartmentPrefix('21-301')).toBe('21')
  })

  it('returns the full string for IDs without a dash', () => {
    // All real CMU IDs have dashes; without one, return the whole string
    expect(getDepartmentPrefix('nodash')).toBe('nodash')
  })
})

describe('buildGraph', () => {
  const allCoursesMap = new Map<string, CourseListItem>([
    ['15-122', { courseID: '15-122', name: 'Principles of Imperative Computation', id: '1' }],
    ['15-112', { courseID: '15-112', name: 'Fundamentals of Programming', id: '2' }],
    ['02-120', { courseID: '02-120', name: 'Intro to Computational Biology', id: '3' }],
    ['15-210', { courseID: '15-210', name: 'Parallel and Sequential Algorithms', id: '4' }],
  ])

  const requisites: RequisiteResponse = {
    prereqs: ['15-112', '02-120'],
    prereqRelations: [['15112', '02120']],
    postreqs: ['15-210'],
  }

  const requisitesMap = new Map<string, RequisiteResponse>([['15-122', requisites]])
  const expandedNodes = new Set(['15-122'])
  const loadingNodeIDs = new Set<string>()

  it('creates a node for the root course', () => {
    const { nodes } = buildGraph('15-122', expandedNodes, requisitesMap, allCoursesMap, loadingNodeIDs)
    expect(nodes.some((n) => n.id === '15-122')).toBe(true)
  })

  it('creates nodes for prereqs and postreqs', () => {
    const { nodes } = buildGraph('15-122', expandedNodes, requisitesMap, allCoursesMap, loadingNodeIDs)
    const ids = nodes.map((n) => n.id)
    expect(ids).toContain('15-112')
    expect(ids).toContain('02-120')
    expect(ids).toContain('15-210')
  })

  it('marks the root node correctly', () => {
    const { nodes } = buildGraph('15-122', expandedNodes, requisitesMap, allCoursesMap, loadingNodeIDs)
    const root = nodes.find((n) => n.id === '15-122')
    expect(root?.data.isRoot).toBe(true)
  })

  it('creates OR edges when a prereqRelation group has multiple courses', () => {
    const orRequisites: RequisiteResponse = {
      prereqs: ['21-127', '21-128'],
      prereqRelations: [['21127', '21128']],
      postreqs: [],
    }
    const orMap = new Map([['15-251', orRequisites]])
    const { edges } = buildGraph('15-251', new Set(['15-251']), orMap, allCoursesMap, loadingNodeIDs)
    const orEdges = edges.filter((e) => e.type === 'orEdge')
    expect(orEdges.length).toBeGreaterThan(0)
  })

  it('creates AND edges for single-course prereq groups', () => {
    const andRequisites: RequisiteResponse = {
      prereqs: ['15-112'],
      prereqRelations: [['15112']],
      postreqs: [],
    }
    const andMap = new Map([['15-122', andRequisites]])
    const { edges } = buildGraph('15-122', new Set(['15-122']), andMap, allCoursesMap, loadingNodeIDs)
    const andEdges = edges.filter((e) => e.type === 'andEdge')
    expect(andEdges.length).toBeGreaterThan(0)
  })

  it('does not create duplicate edges', () => {
    const { edges } = buildGraph('15-122', expandedNodes, requisitesMap, allCoursesMap, loadingNodeIDs)
    const ids = edges.map((e) => e.id)
    const unique = new Set(ids)
    expect(ids.length).toBe(unique.size)
  })

  it('adds prereq nodes for a non-root expanded node', () => {
    const prereqOf15112: RequisiteResponse = {
      prereqs: ['15-110'],
      prereqRelations: [['15110']],
      postreqs: [],
    }
    const extendedAllCourses = new Map([
      ...allCoursesMap,
      ['15-110', { courseID: '15-110', name: 'Principles of Computing', id: '5' }],
    ])
    const extendedRequisites = new Map([
      ...requisitesMap,
      ['15-112', prereqOf15112],
    ])
    // Both root and 15-112 are expanded
    const { nodes, edges } = buildGraph(
      '15-122',
      new Set(['15-122', '15-112']),
      extendedRequisites,
      extendedAllCourses,
      loadingNodeIDs,
    )
    const ids = nodes.map((n) => n.id)
    expect(ids).toContain('15-110')
    // Edge from 15-110 into 15-112 should exist
    expect(edges.some((e) => e.source === '15-110' && e.target === '15-112')).toBe(true)
  })
})
