import type { QuizQuestion } from '../types'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { CheckIcon, ChevronDown, RotateIcon, TrophyIcon } from './Icons'

interface QuizBlockProps {
  questions: QuizQuestion[]
  storageKey: string
}

export default function QuizBlock({ questions, storageKey }: QuizBlockProps) {
  const [selected, setSelected] = useLocalStorage<Record<number, number>>(`${storageKey}:selected`, {})
  const [multiSelected, setMultiSelected] = useLocalStorage<Record<number, number[]>>(
    `${storageKey}:multi`,
    {},
  )
  const [revealed, setRevealed] = useLocalStorage<number[]>(`${storageKey}:revealed`, [])
  const [isOpen, setIsOpen] = useLocalStorage<boolean>(`${storageKey}:open`, false)

  const letter = (n: number) => String.fromCharCode(65 + n)
  const answerIndexes = (question: QuizQuestion) => question.answers ?? [question.answer]

  const choicesFor = (i: number): number[] => {
    const question = questions[i]
    if (question.answers) return multiSelected[i] ?? []
    return selected[i] === undefined ? [] : [selected[i]]
  }

  const isCorrectFor = (i: number): boolean => {
    const question = questions[i]
    const choices = choicesFor(i)
    if (choices.length === 0) return false
    if (!question.answers) return choices[0] === question.answer
    const expected = answerIndexes(question)
    return choices.length === expected.length && expected.every((n) => choices.includes(n))
  }

  const correctText = (question: QuizQuestion) =>
    answerIndexes(question)
      .map((n) => `${letter(n)}. ${question.options[n]}`)
      .join(' · ')

  const clearAnswers = () => {
    setSelected({})
    setMultiSelected({})
  }

  const retake = () => {
    clearAnswers()
    setRevealed([])
  }

  const answeredCount = questions.filter((_, i) => choicesFor(i).length > 0).length
  const correctCount = questions.filter((_, i) => isCorrectFor(i)).length
  const isComplete = answeredCount === questions.length
  const score = Math.round((correctCount / questions.length) * 100)
  const allRevealed = revealed.length === questions.length

  return (
    <div className={`quiz ${isOpen ? 'is-open' : ''}`}>
      <button
        className="quiz-header"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="quiz-header-icon">
          <TrophyIcon width={19} height={19} />
        </span>
        <span className="quiz-header-copy">
          <strong>Practice test</strong>
          <span>
            {isComplete
              ? `Completed · ${correctCount} of ${questions.length} correct`
              : `${answeredCount} of ${questions.length} answered`}
          </span>
        </span>
        {isComplete && <span className="score-chip">{score}%</span>}
        <ChevronDown width={18} height={18} className="quiz-chevron" />
      </button>

      {isOpen && (
        <div className="quiz-body">
          <div className="quiz-toolbar">
            <span className="quiz-count">
              {answeredCount} of {questions.length} answered
              {answeredCount > 0 && ` · ${correctCount} correct`}
            </span>
            <button
              type="button"
              onClick={() => {
                clearAnswers()
                setRevealed(allRevealed ? [] : questions.map((_, i) => i))
              }}
            >
              {allRevealed ? 'Hide all answers' : 'Reveal all answers'}
            </button>
          </div>

          <ol className="quiz-list">
            {questions.map((question, i) => {
              const choices = choicesFor(i)
              const isRevealed = revealed.includes(i)
              const isCorrect = isCorrectFor(i)
              const showFeedback = isRevealed || choices.length > 0
              const indexes = answerIndexes(question)

              return (
                <li
                  key={i}
                  className={`quiz-card ${isCorrect ? 'is-correct' : ''} ${
                    choices.length > 0 && !isCorrect ? 'is-incorrect' : ''
                  }`}
                >
                  <div className="quiz-question">
                    <span className="quiz-num">Q{i + 1}</span>
                    <p>{question.q}</p>
                    {question.answers && <span className="multi-badge">Select all that apply</span>}
                  </div>

                  <div className="quiz-options" role="group" aria-label={`Answers for question ${i + 1}`}>
                    {question.options.map((option, optionIndex) => {
                      const isAnswer = indexes.includes(optionIndex)
                      const isPicked = choices.includes(optionIndex)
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
                            if (question.answers) {
                              setMultiSelected((current) => {
                                const currentChoices = current[i] ?? []
                                return {
                                  ...current,
                                  [i]: currentChoices.includes(optionIndex)
                                    ? currentChoices.filter((n) => n !== optionIndex)
                                    : [...currentChoices, optionIndex],
                                }
                              })
                            } else {
                              setSelected((current) => ({ ...current, [i]: optionIndex }))
                              setMultiSelected((current) => {
                                if (!current[i]) return current
                                const next = { ...current }
                                delete next[i]
                                return next
                              })
                            }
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
                      onClick={() =>
                        setRevealed((current) =>
                          current.includes(i) ? current.filter((n) => n !== i) : [...current, i],
                        )
                      }
                      aria-expanded={isRevealed}
                      type="button"
                    >
                      {isRevealed ? 'Hide answer' : 'Reveal answer'}
                      <ChevronDown width={15} height={15} />
                    </button>
                    {showFeedback && (
                      <div
                        className={`quiz-feedback ${
                          isRevealed && choices.length === 0 ? '' : isCorrect ? 'is-correct' : 'is-wrong'
                        }`}
                      >
                        {isRevealed && choices.length === 0 ? (
                          <span>
                            Answer: <strong>{correctText(question)}</strong>
                          </span>
                        ) : isCorrect ? (
                          <span>
                            <strong>Correct!</strong> {correctText(question)}
                          </span>
                        ) : (
                          <span>
                            <strong>Not quite.</strong> Correct answer: {correctText(question)}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>

          {isComplete && (
            <div className="quiz-result">
              <div className="result-heading">
                <span className="result-icon">
                  <TrophyIcon width={20} height={20} />
                </span>
                <div>
                  <strong>Test complete</strong>
                  <span>Here is how you did</span>
                </div>
              </div>
              <div className="result-score">
                <strong>
                  {score}
                  <span>/100</span>
                </strong>
                <span>
                  {score}% · {correctCount} of {questions.length} correct
                </span>
              </div>
              <div className="result-track">
                <div className="result-fill" style={{ width: `${score}%` }} />
              </div>
              <button className="retake-btn" type="button" onClick={retake}>
                <RotateIcon width={16} height={16} /> Retake test
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
