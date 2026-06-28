# Tarot ProdMans

A small, focused board for tracking product work: backlog → in progress → done.

Includes one extra feature tying back to the name — **Draw a card**, which
picks a random item from your backlog and reveals it with a card-flip, as a
nudge for what to focus on next when everything feels equally important.

## Stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- Tailwind CSS v4
- Client-side state, persisted to `localStorage` (no backend/database yet —
  easy to swap in Postgres + Prisma later if you want sync across devices)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
src/
  app/
    layout.tsx       # fonts, global metadata
    page.tsx          # the board: state, persistence, layout
    globals.css       # design tokens (colors, the card-flip animation)
  components/
    Column.tsx          # one status lane
    TaskCard.tsx          # a single task
    AddTaskForm.tsx        # add-to-backlog form
    DrawCard.tsx            # the "draw a card" focus picker
  lib/
    types.ts                 # Task, Status, Priority types
    storage.ts                 # localStorage load/save (swap for an API later)
```

## Roadmap ideas

- Drag-and-drop between columns (currently uses arrow buttons)
- Persist to a real database (Postgres via Prisma, or Supabase) for
  multi-device / multi-user use
- Tagging / filtering by theme or initiative
- Export board state as a status report
