import type { Lesson } from '../types'
import { CheckIcon, CloseIcon, SearchIcon, ShieldIcon } from './Icons'

interface SidebarProps {
  lessons: Lesson[]
  activeId: number
  completed: number[]
  query: string
  open: boolean
  onSelect: (id: number) => void
  onQueryChange: (value: string) => void
  onClose: () => void
}

export default function Sidebar({
  lessons,
  activeId,
  completed,
  query,
  open,
  onSelect,
  onQueryChange,
  onClose,
}: SidebarProps) {
  const normalized = query.trim().toLowerCase()
  const visible = lessons.filter(
    (lesson) =>
      !normalized ||
      lesson.title.toLowerCase().includes(normalized) ||
      lesson.subtitle.toLowerCase().includes(normalized) ||
      String(lesson.id).includes(normalized),
  )
  const readyCount = lessons.filter((l) => l.status === 'available').length

  return (
    <>
      <div
        className={`sidebar-scrim ${open ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${open ? 'is-open' : ''}`} aria-label="Course navigation">
        <div className="sidebar-inner">
          <div className="brand-row">
            <div className="brand-mark">
              <ShieldIcon width={20} height={20} />
            </div>
            <div className="brand-copy">
              <strong>CySA+ Study</strong>
              <span>Companion Guide</span>
            </div>
            <button className="icon-btn sidebar-close" onClick={onClose} aria-label="Close menu">
              <CloseIcon />
            </button>
          </div>

          <label className="sidebar-search">
            <SearchIcon width={16} height={16} />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Fast search"
              aria-label="Search lessons"
            />
            <kbd>/</kbd>
          </label>

          <div className="nav-group-label">
            <span>Lessons</span>
            <span className="nav-count">{visible.length}</span>
          </div>

          <nav className="lesson-nav">
            {visible.map((lesson) => {
              const isActive = lesson.id === activeId
              const isDone = completed.includes(lesson.id)
              return (
                <a
                  key={lesson.id}
                  href={`/lesson-${lesson.id}`}
                  className={`lesson-link ${isActive ? 'is-active' : ''} ${
                    lesson.status === 'coming' ? 'is-coming' : ''
                  }`}
                  onClick={(event) => {
                    event.preventDefault()
                    onSelect(lesson.id)
                  }}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="lesson-num">
                    {isDone ? <CheckIcon width={13} height={13} /> : String(lesson.id).padStart(2, '0')}
                  </span>
                  <span className="lesson-name">{lesson.title}</span>
                  {lesson.status === 'coming' && <span className="soon-badge">Soon</span>}
                </a>
              )
            })}
            {visible.length === 0 && (
              <p className="no-results">No lessons match “{query}”.</p>
            )}
          </nav>

          <div className="sidebar-footer">
            <div className="progress-top">
              <span>Your progress</span>
              <strong>
                {completed.length}/{lessons.length}
              </strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${(completed.length / lessons.length) * 100}%` }}
              />
            </div>
            <p>
              {readyCount} {readyCount === 1 ? 'lesson' : 'lessons'} ready · more coming soon
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}
