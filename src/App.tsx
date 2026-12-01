import { useEffect, useState } from 'react'
import ComingSoon from './components/ComingSoon'
import Header from './components/Header'
import LessonView from './components/LessonView'
import Sidebar from './components/Sidebar'
import { lessons } from './data/lessons'
import './App.css'

const STORAGE_KEY = 'cysa-completed-lessons'

function loadCompleted(): number[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? (JSON.parse(stored) as number[]) : []
  } catch {
    return []
  }
}

export default function App() {
  const [activeId, setActiveId] = useState(1)
  const [query, setQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [completed, setCompleted] = useState<number[]>(loadCompleted)

  const lesson = lessons.find((item) => item.id === activeId) ?? lessons[0]

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
  }, [completed])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activeId])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        event.preventDefault()
        document.querySelector<HTMLInputElement>('.sidebar-search input')?.focus()
      }
      if (event.key === 'Escape') setSidebarOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const selectLesson = (id: number) => {
    setActiveId(id)
    setSidebarOpen(false)
  }

  const toggleComplete = (id: number) => {
    setCompleted((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  return (
    <div className="app-shell">
      <Sidebar
        lessons={lessons}
        activeId={activeId}
        completed={completed}
        query={query}
        open={sidebarOpen}
        onSelect={selectLesson}
        onQueryChange={setQuery}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-area">
        <Header
          lessonNumber={lesson.id}
          lessonTitle={lesson.title}
          query={query}
          onQueryChange={setQuery}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="content">
          {lesson.status === 'available' ? (
            <LessonView
              lesson={lesson}
              lessons={lessons}
              completed={completed}
              onSelect={selectLesson}
              onToggleComplete={toggleComplete}
            />
          ) : (
            <ComingSoon lesson={lesson} lessons={lessons} onSelect={selectLesson} />
          )}
        </main>
      </div>
    </div>
  )
}
