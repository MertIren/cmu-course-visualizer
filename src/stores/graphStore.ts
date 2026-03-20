import { create } from 'zustand'

interface GraphState {
  rootCourseID: string | null
  /** Course IDs whose prerequisites we've fetched and displayed. Includes root. */
  expandedNodes: Set<string>
  selectedNodeID: string | null

  setRoot: (courseID: string) => void
  expandNode: (courseID: string) => void
  collapseNode: (courseID: string) => void
  selectNode: (courseID: string | null) => void
  reset: () => void
}

export const useGraphStore = create<GraphState>((set) => ({
  rootCourseID: null,
  expandedNodes: new Set<string>(),
  selectedNodeID: null,

  setRoot: (courseID) =>
    set({
      rootCourseID: courseID,
      expandedNodes: new Set([courseID]),
      selectedNodeID: null,
    }),

  expandNode: (courseID) =>
    set((state) => ({
      expandedNodes: new Set([...state.expandedNodes, courseID]),
    })),

  collapseNode: (courseID) =>
    set((state) => {
      const next = new Set(state.expandedNodes)
      next.delete(courseID)
      return { expandedNodes: next }
    }),

  selectNode: (courseID) => set({ selectedNodeID: courseID }),

  reset: () =>
    set({ rootCourseID: null, expandedNodes: new Set(), selectedNodeID: null }),
}))
