# Saytica Eval Console

A clean, modern web application built for the Saytica Software Developer Intern take-home task.

## Features

- **Model Leaderboard**: Sortable table with search. Handles null values, dirty data (extra spaces, inconsistent dates).
- **Task Board**: Role-based views (Annotator/Client toggle).
  - Annotator: View assigned tasks + update status (pending → in_progress → done) via backend.
  - Client: Read-only progress dashboard with completion % and status breakdown.
- Responsive Tailwind design with dark mode support.
- Data served from Next.js API routes (in-memory updates for demo).

## Tech Stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Real backend API routes

## How to Run (Linux)

```bash
cd saytica-eval-console

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Key Decisions & Trade-offs

1. **Next.js over full MERN**: Simpler setup, built-in API routes, easy Vercel deploy. Sufficient for this scope.
2. **In-memory state for tasks**: Fast demo. In production would use MongoDB or Prisma.
3. **Data Cleaning**: Trimmed names/providers, handled nulls gracefully, normalized dates.
4. **UI/UX**: Clean cards, intuitive role toggle, visual progress indicators.
5. **Sorting**: Null values pushed to bottom appropriately.

The app demonstrates thoughtful handling of incomplete data and solid full-stack fundamentals.

**Deployed example**: (You can deploy to Vercel easily)

Good luck in the interview! 🚀
