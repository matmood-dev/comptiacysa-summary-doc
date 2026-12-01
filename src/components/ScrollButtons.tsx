import { useEffect, useState } from 'react'
import { ArrowDownIcon, ArrowUpIcon } from './Icons'

export default function ScrollButtons() {
  const [atTop, setAtTop] = useState(true)
  const [atBottom, setAtBottom] = useState(false)

  useEffect(() => {
    const update = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setAtTop(window.scrollY <= 40)
      setAtBottom(window.scrollY >= maxScroll - 40)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const scrollTo = (position: number) => window.scrollTo({ top: position, behavior: 'smooth' })

  return (
    <div className="scroll-buttons" aria-label="Page scroll controls">
      <button
        type="button"
        className={`scroll-btn ${atBottom ? 'is-hidden' : ''}`}
        onClick={() => scrollTo(document.documentElement.scrollHeight)}
        aria-label="Go to bottom"
        title="Go to bottom"
      >
        <ArrowDownIcon width={18} height={18} />
      </button>
      <button
        type="button"
        className={`scroll-btn ${atTop ? 'is-hidden' : ''}`}
        onClick={() => scrollTo(0)}
        aria-label="Go to top"
        title="Go to top"
      >
        <ArrowUpIcon width={18} height={18} />
      </button>
    </div>
  )
}
