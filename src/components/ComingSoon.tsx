import type { Lesson } from '../types'
import { BookIcon, ChevronRight, ClockIcon, ShieldIcon } from './Icons'

interface ComingSoonProps {
  lesson: Lesson
  lessons: Lesson[]
  onSelect: (id: number) => void
}

export default function ComingSoon({ lesson, lessons, onSelect }: ComingSoonProps) {
  const index = lessons.findIndex((item) => item.id === lesson.id)
  const prev = lessons[index - 1]
  const next = lessons[index + 1]

  return (
    <article className="lesson-view">
      <div className="coming-card">
        <div className="coming-badge">
          <ShieldIcon width={28} height={28} />
        </div>
        <span className="eyebrow">Lesson {String(lesson.id).padStart(2, '0')}</span>
        <h1>{lesson.title}</h1>
        <p>{lesson.subtitle}</p>

        <div className="coming-status">
          <span className="status-pulse" />
          Summary in progress
        </div>

        <div className="coming-grid">
          <div>
            <BookIcon width={18} height={18} />
            <strong>Structured notes</strong>
            <span>Key concepts, definitions and exam tips.</span>
          </div>
          <div>
            <ClockIcon width={18} height={18} />
            <strong>Quick review</strong>
            <span>A focused summary built for last-minute prep.</span>
          </div>
          <div>
            <ShieldIcon width={18} height={18} />
            <strong>Practice questions</strong>
            <span>Scenario-style questions with instant answers.</span>
          </div>
        </div>

        <p className="coming-note">
          This lesson is a placeholder. Open <code>src/data/lessons.ts</code> to add its summary
          when you are ready.
        </p>
      </div>

      <nav className="lesson-nav-footer" aria-label="Lesson pagination">
        {prev ? (
          <button onClick={() => onSelect(prev.id)} type="button" className="page-btn">
            <span>
              <ChevronRight width={16} height={16} className="flip" /> Previous
            </span>
            <strong>{prev.title}</strong>
          </button>
        ) : (
          <div className="page-btn placeholder" />
        )}
        {next ? (
          <button onClick={() => onSelect(next.id)} type="button" className="page-btn align-right">
            <span>
              Next <ChevronRight width={16} height={16} />
            </span>
            <strong>{next.title}</strong>
          </button>
        ) : (
          <div className="page-btn placeholder" />
        )}
      </nav>
    </article>
  )
}
