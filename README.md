# CySA+ Study — Companion Guide

A small documentation-style web app for studying CompTIA CySA+. It ships with all 14 lessons in the sidebar, and all 14 lessons (Objectives 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 2.5, 3.1, 3.2 and 4.1) are fully written out with summaries, key reminders, and interactive quizzes.

Built with React + TypeScript + Vite. No backend or database — content lives in one TypeScript file.

## Run it

```bash
npm install
npm run dev
```

Other commands: `npm run build`, `npm run lint`, `npm run preview`.

## Features

- Documentation layout inspired by the reference UI: searchable sidebar, breadcrumbs, rounded cards, warm peach accents and a dark quick-reference panel.
- Rich lesson content: definitions, comparison tables, exam tips, ordered steps and checklists.
- A collapsible 20-question multiple-choice test with instant right/wrong feedback, a reveal-all answer key, a final score out of 100 and a retake button.
- Every lesson has its own URL (`/lesson-1` through `/lesson-14`); visiting `/` opens Lesson 1. Navigation uses the browser History API, so back/forward works and links can be copied or bookmarked. If you deploy to static hosting, add a rewrite rule that serves `index.html` for unknown paths.
- All study progress (active lesson, completed lessons, checklist items and every quiz answer/reveal/score) is saved in `localStorage` and restored on reload.
- On-this-page navigation, previous/next lesson pagination and a completion checklist saved in `localStorage`.
- Responsive layout: the sidebar becomes a slide-out drawer on smaller screens, with floating go-to-top / go-to-bottom buttons for the long lesson pages.
- Press `/` to focus lesson search, `Esc` to close the drawer.

## Adding a lesson summary

Open `src/data/lessons.ts`. Find the lesson you want to fill in and change `status` from `'coming'` to `'available'`, add a `minutes` value and write its `sections`.

Sections are made of typed blocks, so content stays structured:

```ts
{
  id: 'my-section',
  title: 'My section',
  blocks: [
    { type: 'paragraph', text: 'Plain explanatory text.' },
    { type: 'heading', level: 3, text: 'Subheading' },
    { type: 'list', items: ['Point one', 'Point two'] },
    { type: 'steps', items: ['First do this', 'Then this'] },
    { type: 'table', headers: ['Control', 'Example'], rows: [['Firewall', 'Blocks traffic']] },
    { type: 'tip', text: 'Exam tip shown in the highlighted callout.' },
    { type: 'callout', title: 'Note', tone: 'info', text: 'Extra context.' },
    { type: 'definition', term: 'Term', text: 'Definition.' },
    { type: 'pairs', items: [{ term: 'Avoid', text: 'Stop the activity' }] },
    { type: 'remember', items: ['Thing to memorize'] },
    {
      type: 'quiz',
      questions: [
        {
          q: 'Question?',
          options: ['Wrong option', 'Correct option', 'Wrong option', 'Wrong option'],
          answer: 1, // zero-based index of the correct option (B here)
        },
      ],
    },
  ],
}
```

Available tones for `callout`: `info`, `warning`, `success`, `accent`.

Lesson 1 is a complete worked example of every block type. The renderer lives in `src/components/ContentRenderer.tsx`; styling is in `src/index.css` (tokens/base) and `src/App.css` (components).
