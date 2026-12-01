export type Tone = 'info' | 'warning' | 'success' | 'accent'

export interface QuizQuestion {
  q: string
  /** Answer choices, shown in order as A, B, C, D… */
  options: string[]
  /** Zero-based index of the correct option (single-answer questions). */
  answer: number
  /** For "select all that apply" questions, the indexes of every correct option. */
  answers?: number[]
}

export type Block =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 3 | 4; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'steps'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'tip'; text: string }
  | { type: 'callout'; title: string; text: string; tone?: Tone }
  | { type: 'definition'; term: string; text: string }
  | { type: 'pairs'; items: { term: string; text: string }[] }
  | { type: 'quiz'; questions: QuizQuestion[] }
  | { type: 'remember'; items: string[] }

export interface Section {
  id: string
  title: string
  blocks: Block[]
}

export interface Lesson {
  id: number
  slug: string
  title: string
  subtitle: string
  objective?: string
  status: 'available' | 'coming'
  minutes: number
  cheatSheet?: string[]
  sections: Section[]
}
