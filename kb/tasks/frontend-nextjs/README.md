# Frontend: move apps/web to Next.js

- **Goal:** Replace the React + Vite web app with Next.js (App Router), Tailwind CSS and shadcn/ui, so the team builds every screen on one frontend stack.
- **Owner:** hardikd-zignuts
- **Status:** Doing
- **Updated:** 2026-12-25

## Where the code is
Code repo, branch `frontend-nextjs`. Files: `apps/web/` (rewritten), root `package.json`, `docker-compose.yml`, `.env.example`.

## Next steps
1. Abhishek confirms the stack change and the design system in `kb/05-tech-stack.md`.
2. Tell the team the web app is on port 3000 now, not 5173.
3. Build the first feature screen using `DESIGN.md` and `/design`.

## How to run or check it
In the code repo (`core/hackathon-2026-team-top-table/`):

| Command | What you must see |
|---|---|
| `npm run setup` | Installs without error |
| `npm run dev` | Web on http://localhost:3000, API on http://localhost:8000 |
| open http://localhost:3000/health | The status the API returns, not an error |
| `npm run check` | Typecheck passes and `api imports ok` |

## Files
| File | What it holds |
|---|---|
| `context-and-decisions.md` | Findings, decisions, change log |
| `open-questions.md` | Questions and answers |
