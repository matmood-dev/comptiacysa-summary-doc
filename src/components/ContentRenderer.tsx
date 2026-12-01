import type { Block } from '../types'
import QuizBlock from './QuizBlock'
import RememberBlock from './RememberBlock'
import { BulbIcon } from './Icons'

interface ContentRendererProps {
  blocks: Block[]
  lessonId: number
}

export default function ContentRenderer({ blocks, lessonId }: ContentRendererProps) {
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

          case 'remember':
            return (
              <RememberBlock
                key={index}
                items={block.items}
                storageKey={`cysa-study:remember:${lessonId}:${index}`}
              />
            )

          case 'quiz':
            return (
              <QuizBlock
                key={index}
                questions={block.questions}
                storageKey={`cysa-study:quiz:${lessonId}:${index}`}
              />
            )

          default:
            return null
        }
      })}
    </div>
  )
}
