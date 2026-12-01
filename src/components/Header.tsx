import { ChevronRight, MenuIcon, SearchIcon } from './Icons'

interface HeaderProps {
  lessonNumber: number
  lessonTitle: string
  query: string
  onQueryChange: (value: string) => void
  onMenuClick: () => void
}

export default function Header({
  lessonNumber,
  lessonTitle,
  query,
  onQueryChange,
  onMenuClick,
}: HeaderProps) {
  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenuClick} aria-label="Open navigation">
        <MenuIcon />
      </button>

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <span>CySA+ Guide</span>
        <ChevronRight width={14} height={14} />
        <span>Lesson {String(lessonNumber).padStart(2, '0')}</span>
        <ChevronRight width={14} height={14} />
        <strong>{lessonTitle}</strong>
      </nav>

      <div className="topbar-actions">
        <label className="topbar-search">
          <SearchIcon width={16} height={16} />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search documentation"
            aria-label="Search documentation"
          />
        </label>
        <button className="ghost-btn" type="button">
          Sign In
        </button>
        <button className="solid-btn" type="button">
          Sign Up
        </button>
      </div>
    </header>
  )
}
