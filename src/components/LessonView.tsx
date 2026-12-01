import { useState } from 'react'
import type { Lesson } from '../types'
import ContentRenderer from './ContentRenderer'
import {
  BookIcon,
  CheckIcon,
  ChevronRight,
  ClockIcon,
  ListIcon,
  ShieldIcon,
  SparkIcon,
} from './Icons'

interface LessonViewProps {
  lesson: Lesson
  lessons: Lesson[]
  completed: number[]
  onSelect: (id: number) => void
  onToggleComplete: (id: number) => void
}

function PhoneArt() {
  return (
    <svg className="phone-art" viewBox="0 0 340 230" role="img" aria-label="Phone illustration">
      <defs>
        <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fdfcff" />
          <stop offset="100%" stopColor="#e8e4f4" />
        </linearGradient>
        <linearGradient id="card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e9a97e" />
          <stop offset="100%" stopColor="#d97a4a" />
        </linearGradient>
      </defs>
      <ellipse cx="170" cy="205" rx="86" ry="11" fill="rgba(40,28,20,.10)" />
      <g transform="rotate(-9 170 110)">
        <rect x="116" y="14" width="108" height="184" rx="19" fill="#22283a" />
        <rect x="121" y="19" width="98" height="174" rx="15" fill="url(#screen)" />
        <rect x="155" y="23" width="30" height="5" rx="2.5" fill="#22283a" />
        <rect x="132" y="46" width="42" height="7" rx="3.5" fill="#d9d4e6" />
        <rect x="132" y="61" width="66" height="5" rx="2.5" fill="#e6e2ee" />
        <rect x="132" y="74" width="54" height="5" rx="2.5" fill="#e6e2ee" />
        <rect x="132" y="100" width="76" height="54" rx="9" fill="#f1eef8" />
        <circle cx="150" cy="118" r="8" fill="url(#card)" />
        <rect x="164" y="113" width="34" height="5" rx="2.5" fill="#cfc9de" />
        <rect x="164" y="124" width="24" height="4" rx="2" fill="#ddd8e8" />
        <rect x="132" y="166" width="64" height="12" rx="6" fill="#22283a" />
      </g>
      <g transform="translate(222 34)">
        <rect width="74" height="52" rx="13" fill="#ffffff" opacity=".96" />
        <rect x="10" y="10" width="16" height="16" rx="5" fill="url(#card)" />
        <rect x="32" y="13" width="30" height="4" rx="2" fill="#d8d2dc" />
        <rect x="32" y="22" width="20" height="4" rx="2" fill="#e6e1e9" />
        <rect x="10" y="34" width="52" height="5" rx="2.5" fill="#efeaf0" />
      </g>
    </svg>
  )
}

export default function LessonView({
  lesson,
  lessons,
  completed,
  onSelect,
  onToggleComplete,
}: LessonViewProps) {
  const isDone = completed.includes(lesson.id)
  const index = lessons.findIndex((item) => item.id === lesson.id)
  const prev = lessons[index - 1]
  const next = lessons[index + 1]
  const [copied, setCopied] = useState(false)

  const copyCheatSheet = async () => {
    if (!lesson.cheatSheet) return
    try {
      await navigator.clipboard.writeText(lesson.cheatSheet.join('\n'))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard access can be blocked; the notes remain selectable below.
    }
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <article className="lesson-view" key={lesson.id}>
      <div className="hero-card">
        <div className="hero-art">
          <PhoneArt />
        </div>
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Lesson {String(lesson.id).padStart(2, '0')} · Exam Objective {lesson.objective ?? '—'}
          </div>
          <h1>{lesson.title}</h1>
          <p className="hero-subtitle">{lesson.subtitle}</p>
          <div className="hero-meta">
            <span>
              <ClockIcon width={15} height={15} /> {lesson.minutes} min read
            </span>
            <span>
              <BookIcon width={15} height={15} /> {lesson.sections.length} sections
            </span>
            <span>
              <SparkIcon width={15} height={15} /> Study notes
            </span>
          </div>
        </div>
      </div>

      {lesson.cheatSheet && (
        <div className="cheat-card">
          <div className="cheat-top">
            <span>
              <SparkIcon width={15} height={15} /> Quick reference
            </span>
            <button type="button" onClick={copyCheatSheet}>
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <pre>{lesson.cheatSheet.join('\n')}</pre>
        </div>
      )}

      <div className="toc-card">
        <div className="toc-heading">
          <ListIcon width={16} height={16} />
          <span>On this page</span>
        </div>
        <div className="toc-grid">
          {lesson.sections.map((section, i) => (
            <button key={section.id} onClick={() => scrollTo(section.id)} type="button">
              <span>{String(i + 1).padStart(2, '0')}</span>
              {section.title}
            </button>
          ))}
        </div>
      </div>

      {lesson.sections.map((section, i) => (
        <section key={section.id} id={section.id} className="doc-section">
          <div className="section-heading">
            <span className="section-index">{String(i + 1).padStart(2, '0')}</span>
            <h2>{section.title}</h2>
          </div>
          <ContentRenderer blocks={section.blocks} lessonId={lesson.id} />
        </section>
      ))}

      <button
        className={`complete-btn ${isDone ? 'is-done' : ''}`}
        onClick={() => onToggleComplete(lesson.id)}
        type="button"
      >
        <span className="complete-icon">
          {isDone ? <CheckIcon width={16} height={16} /> : <ShieldIcon width={16} height={16} />}
        </span>
        {isDone ? 'Lesson marked as complete' : 'Mark lesson as complete'}
      </button>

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
