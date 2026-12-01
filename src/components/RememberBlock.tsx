import { useLocalStorage } from '../hooks/useLocalStorage'
import { CheckIcon } from './Icons'

interface RememberBlockProps {
  items: string[]
  storageKey: string
}

export default function RememberBlock({ items, storageKey }: RememberBlockProps) {
  const [checked, setChecked] = useLocalStorage<number[]>(`${storageKey}:checked`, [])
  const allChecked = checked.length === items.length

  return (
    <div className="remember-box">
      <button
        className="remember-reset"
        onClick={() => setChecked(allChecked ? [] : items.map((_, i) => i))}
        type="button"
      >
        {allChecked ? 'Reset checklist' : 'Mark all as reviewed'}
      </button>
      <ul className="remember-list">
        {items.map((item, i) => {
          const isChecked = checked.includes(i)
          return (
            <li key={i}>
              <label className={isChecked ? 'is-checked' : ''}>
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() =>
                    setChecked((current) =>
                      current.includes(i) ? current.filter((n) => n !== i) : [...current, i],
                    )
                  }
                />
                <span className="custom-check">
                  <CheckIcon width={12} height={12} />
                </span>
                <span>{item}</span>
              </label>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
