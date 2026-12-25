# Context and decisions

## Context
`apps/web` was React + Vite (commit `8525782`). This task replaces it with Next.js.

Things to know before you continue:

- The package keeps the name `@toptable/web`, so the npm workspace and the root scripts
  (`dev:web`, `build`, `check`) keep working.
- Every call to the API still lives in `apps/web/src/api.ts`. A component never calls `fetch`.
  This is the rule in `CLAUDE.md` and Next.js does not change it.
- Each feature still gets `apps/web/src/features/<ID>/`. The route file under `src/app/`
  stays thin and imports from the feature folder, so two pairs never edit the same file.
- Next.js reads `.env` from its own folder, but the team rule is one `.env` at the root of
  the code repo. `apps/web/next.config.ts` loads `../../.env` so the rule still holds.

## Decisions
| # | Date | Decision | Why | Who |
|---|---|---|---|---|
| 1 | 2026-12-25 | Replace Vite with Next.js instead of adding Tailwind to Vite or running two web apps | One frontend for nine people. Two web apps in one monorepo confuse a hackathon team | Hardik |
| 2 | 2026-12-25 | Web app moves from port 5173 to port 3000 | Next.js default. Changing it costs more than it gives | Hardik |
| 3 | 2026-12-25 | Browser env names change from `VITE_` to `NEXT_PUBLIC_` | Next.js only exposes `NEXT_PUBLIC_`. The `VITE_` line in `CLAUDE.md` is now stale and Mukund must fix it | Hardik |
| 4 | 2026-12-25 | Scaffold includes app shell, theme and a working health page | Pairs start from a real example, not an empty canvas | Hardik |

## Tried and dropped
- Do not write `apps/web/next.config.ts` by hand without the `turbopack.rules` block.
  `create-next-app` puts the Tailwind v4 loader there. Without it the app builds and runs,
  but no style is applied and the page looks like plain HTML.
- `<Button asChild><Link/></Button>` does not work. This shadcn build uses Base UI, not Radix.
  Use `<Button render={<Link href="..." />}>Text</Button>`.

## Change log
_Newest first. One line for each change: date, who, what._

- 2026-12-25, Hardik, Next.js 16.5.3 + Tailwind 4.3.3 + shadcn/ui in place. `npm run check` and `npm run build` pass. Home, health and theme checked in a browser.
- 2026-12-25, Hardik, Task folder created. Design agreed: Next.js replaces Vite.
