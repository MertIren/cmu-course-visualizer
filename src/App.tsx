import { useGraphStore } from './stores/graphStore'
import { Header } from './components/Header'
import { GraphCanvas } from './components/GraphCanvas'
import { CoursePanel } from './components/CoursePanel'
import { EmptyState } from './components/EmptyState'

export default function App() {
  const rootCourseID = useGraphStore((s) => s.rootCourseID)

  return (
    <div className="app-layout">
      <Header />
      <div className="app-body">
        {rootCourseID ? <GraphCanvas /> : <EmptyState />}
        <CoursePanel />
      </div>
    </div>
  )
}
