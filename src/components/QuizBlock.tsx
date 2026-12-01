import type { QuizQuestion } from '../types'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { CheckIcon, ChevronDown, RotateIcon, TrophyIcon } from './Icons'

interface QuizBlockProps {
  questions: QuizQuestion[]
  storageKey: string
}

export default function QuizBlock({ questions, storageKey }: QuizBlockProps) {
  const [selected, setSelected] = useLocalStorage<Record<number, number>>(`${storageKey}:selected`, {})
  const [revealed, setRevealed] = useLocalStorage<number[]>(`${storageKey}:revealed`, [])
  const [isOpen, setIsOpen] = useLocalStorage<boolean>(`${storageKey}:open`, false)

  const letter = (n: number) => String.fromCharCode(65 + n)
  const answeredCount = Object.keys(selected).length
  const correctCount = questions.filter((question, i) => selected[i] === question.answer).length
  const isComplete = answeredCount === questions.length
  const score = Math.round((correctCount / questions.length) * 100)
  const allRevealed = revealed.length === questions.length

  const retake = () => {
    setSelected({})
    setRevealed([])
  }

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
                setSelected({})
                setRevealed(allRevealed ? [] : questions.map((_, i) => i))
              }}
            >
              {allRevealed ? 'Hide all answers' : 'Reveal all answers'}
            </button>
          </div>

          <ol className="quiz-list">
            {questions.map((question, i) => {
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
                <span>{score}% · {correctCount} of {questions.length} correct</span>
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
