import { useState } from 'react'
import type { Block } from '../types'
import { BulbIcon, CheckIcon, ChevronDown } from './Icons'

interface ContentRendererProps {
  blocks: Block[]
}

export default function ContentRenderer({ blocks }: ContentRendererProps) {
  const [revealed, setRevealed] = useState<number[]>([])
  const [selected, setSelected] = useState<Record<number, number>>({})
  const [checked, setChecked] = useState<number[]>([])

  const toggle = (index: number, list: number[], setter: (next: number[]) => void) => {
    setter(list.includes(index) ? list.filter((i) => i !== index) : [...list, index])
  }

  return (
    <div className="blocks">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p key={index} className="prose-p">
                {block.text}
              </p>
            )

          case 'heading':
            return block.level === 3 ? (
              <h3 key={index} className="subhead">
                {block.text}
              </h3>
            ) : (
              <h4 key={index} className="subhead subhead--sm">
                {block.text}
              </h4>
            )

          case 'list':
            return (
              <ul key={index} className="bullet-list">
                {block.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )

          case 'steps':
            return (
              <ol key={index} className="step-list">
                {block.items.map((item, i) => (
                  <li key={i}>
                    <span className="step-num">{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            )

          case 'table':
            return (
              <div key={index} className="table-wrap">
                <table className="doc-table">
                  <thead>
                    <tr>
                      {block.headers.map((header, i) => (
                        <th key={i}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )

          case 'tip':
            return (
              <div key={index} className="exam-tip">
                <span className="tip-icon">
                  <BulbIcon width={17} height={17} />
                </span>
                <div>
                  <span className="tip-label">Exam tip</span>
                  <p>{block.text}</p>
                </div>
              </div>
            )

          case 'callout':
            return (
              <div key={index} className={`callout callout--${block.tone ?? 'info'}`}>
                <strong>{block.title}</strong>
                <p>{block.text}</p>
              </div>
            )

          case 'definition':
            return (
              <div key={index} className="definition">
                <span className="definition-term">{block.term}</span>
                <p>{block.text}</p>
              </div>
            )

          case 'pairs':
            return (
              <div key={index} className="pair-list">
                {block.items.map((pair, i) => (
                  <div key={i} className="pair-row">
                    <span className="pair-term">{pair.term}</span>
                    <span className="pair-arrow">→</span>
                    <span className="pair-text">{pair.text}</span>
                  </div>
                ))}
              </div>
            )

          case 'remember': {
            const allChecked = checked.length === block.items.length
            return (
              <div key={index} className="remember-box">
                <button
                  className="remember-reset"
                  onClick={() => setChecked(allChecked ? [] : block.items.map((_, i) => i))}
                  type="button"
                >
                  {allChecked ? 'Reset checklist' : 'Mark all as reviewed'}
                </button>
                <ul className="remember-list">
                  {block.items.map((item, i) => {
                    const isChecked = checked.includes(i)
                    return (
                      <li key={i}>
                        <label className={isChecked ? 'is-checked' : ''}>
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggle(i, checked, setChecked)}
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

          case 'quiz': {
            const letter = (n: number) => String.fromCharCode(65 + n)
            const answeredCount = Object.keys(selected).length
            const correctCount = block.questions.filter((question, i) => selected[i] === question.answer).length
            const allRevealed = revealed.length === block.questions.length

            return (
              <div key={index} className="quiz">
                <div className="quiz-toolbar">
                  <span className="quiz-count">
                    {answeredCount} of {block.questions.length} answered
                    {answeredCount > 0 && ` · ${correctCount} correct`}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelected({})
                      setRevealed(allRevealed ? [] : block.questions.map((_, i) => i))
                    }}
                  >
                    {allRevealed ? 'Hide all answers' : 'Reveal all answers'}
                  </button>
                </div>
                <ol className="quiz-list">
                  {block.questions.map((question, i) => {
                    const choice = selected[i]
                    const isRevealed = revealed.includes(i)
                    const isCorrect = choice === question.answer
                    const showFeedback = isRevealed || choice !== undefined
                    const correctText = `${letter(question.answer)}. ${question.options[question.answer]}`

                    return (
                      <li
                        key={i}
                        className={`quiz-card ${isCorrect ? 'is-correct' : ''} ${
                          choice !== undefined && !isCorrect ? 'is-incorrect' : ''
                        }`}
                      >
                        <div className="quiz-question">
                          <span className="quiz-num">Q{i + 1}</span>
                          <p>{question.q}</p>
                        </div>

                        <div className="quiz-options" role="group" aria-label={`Answers for question ${i + 1}`}>
                          {question.options.map((option, optionIndex) => {
                            const isAnswer = optionIndex === question.answer
                            const isPicked = choice === optionIndex
                            const classes = [
                              'quiz-option',
                              isPicked ? 'is-picked' : '',
                              showFeedback && isAnswer ? 'is-answer' : '',
                              showFeedback && isPicked && !isAnswer ? 'is-wrong' : '',
                            ]
                              .filter(Boolean)
                              .join(' ')

                            return (
                              <button
                                key={optionIndex}
                                type="button"
                                className={classes}
                                aria-pressed={isPicked}
                                onClick={() => {
                                  setSelected((current) => ({ ...current, [i]: optionIndex }))
                                  setRevealed((current) => current.filter((n) => n !== i))
                                }}
                              >
                                <span className="option-letter">{letter(optionIndex)}</span>
                                <span className="option-text">{option}</span>
                                {showFeedback && isAnswer && (
                                  <CheckIcon width={14} height={14} className="option-mark" />
                                )}
                              </button>
                            )
                          })}
                        </div>

                        <div className="quiz-footer">
                          <button
                            className="quiz-toggle"
                            onClick={() => toggle(i, revealed, setRevealed)}
                            aria-expanded={isRevealed}
                            type="button"
                          >
                            {isRevealed ? 'Hide answer' : 'Reveal answer'}
                            <ChevronDown width={15} height={15} />
                          </button>
                          {showFeedback && (
                            <div
                              className={`quiz-feedback ${
                                isRevealed && choice === undefined
                                  ? ''
                                  : isCorrect
                                    ? 'is-correct'
                                    : 'is-wrong'
                              }`}
                            >
                              {isRevealed && choice === undefined ? (
                                <span>
                                  Answer: <strong>{correctText}</strong>
                                </span>
                              ) : isCorrect ? (
                                <span>
                                  <strong>Correct!</strong> {correctText}
                                </span>
                              ) : (
                                <span>
                                  <strong>Not quite.</strong> Correct answer: {correctText}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </div>
            )
          }

          default:
            return null
        }
      })}
    </div>
  )
}
