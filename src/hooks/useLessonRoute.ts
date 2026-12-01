import { useEffect, useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

export function lessonPath(id: number): string {
  return `/lesson-${id}`
}

export function pathToLessonId(pathname: string, total: number): number | null {
  const match = pathname.match(/^\/lesson-(\d+)\/?$/)
  if (!match) return null
  const id = Number(match[1])
  return id >= 1 && id <= total ? id : null
}

/**
 * Keeps the active lesson in sync with /lesson-N in the address bar.
 * The URL wins on load; an empty or unknown path opens lesson 1.
 */
export function useLessonRoute(total: number) {
  const [, setRememberedId] = useLocalStorage<number>('cysa-study:active-lesson', 1)
  const [activeId, setActiveId] = useState<number>(
    () => pathToLessonId(window.location.pathname, total) ?? 1,
  )

  useEffect(() => {
    const path = lessonPath(activeId)
    if (window.location.pathname !== path) {
      window.history.replaceState({ lessonId: activeId }, '', path)
    }
    setRememberedId(activeId)
  }, [activeId, setRememberedId])

  useEffect(() => {
    const onPopState = () => {
      const id = pathToLessonId(window.location.pathname, total)
      if (id !== null) setActiveId(id)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [total])

  const navigate = (id: number) => {
    if (id === activeId) return
    window.history.pushState({ lessonId: id }, '', lessonPath(id))
    setActiveId(id)
  }

  return { activeId, navigate }
}
