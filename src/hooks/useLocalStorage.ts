import { useEffect, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'

/** A useState that mirrors its value into localStorage under `key`. */
export function useLocalStorage<T>(key: string, initialValue: T): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored === null ? initialValue : (JSON.parse(stored) as T)
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can be unavailable (private mode / quota); state still works in memory.
    }
  }, [key, value])

  return [value, setValue]
}
