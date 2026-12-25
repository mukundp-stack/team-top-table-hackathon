# 05. Tech stack

- **Owner:** Abhishek

| Part | Choice | Version | Notes |
|---|---|---|---|
| Front end | Next.js (App Router) + Tailwind CSS + shadcn/ui + TypeScript, in `apps/web` | Next.js 16.5.3, React 19.3.1, Tailwind 4.3.3, TypeScript 5 | Port 3000. Design rules in `DESIGN.md` |
| Back end | FastAPI (Python), in `apps/api` | FastAPI 0.115 or newer, Python 3.10 or newer | Port 8000, packages with uv |
| Database | None yet | | Add one when a feature needs stored data |
| AI | Not chosen | | |
| Hosting | Not decided | | |

The stack is in the code repo. Abhishek has not confirmed it yet.

The web app moved from React + Vite to Next.js on 2026-12-25. See `kb/tasks/frontend-nextjs/`.

## Run the project
You need Node 20 or newer and [uv](https://docs.astral.sh/uv/). Run these in the code repo (`core/hackathon-2026-team-top-table/`), not in the root repo.

| Task | Command |
|---|---|
| Environment file, first time | `cp .env.example .env` |
| Install both apps, first time and after a pull that changes packages | `npm run setup` |
| Start both apps | `npm run dev` |
| Start one app | `npm run dev:web` or `npm run dev:api` |
| Check before a merge | `npm run check` |
| Build the web app | `npm run build` |
| Docker, optional and not tested | `npm run docker:up`, `npm run docker:down` |

`npm run setup` in the **root repo** is a different command. It clones the code repo.

## Web app rules
- **The design rules are in `DESIGN.md` at the root of this repo. They are binding for every
  screen and every agent.** Run `npm run dev` and open `/design` to see the whole system.
- Colour, radius, shadow and spacing are tokens in `apps/web/src/app/globals.css`. Never write
  a raw colour or a Tailwind palette class such as `bg-zinc-800`.
- All 63 shadcn components are installed in `apps/web/src/components/ui/`. Reuse them.
- The shell (sidebar, top bar, composer) is in `apps/web/src/components/shell/` and is applied
  once in `src/app/layout.tsx`. A screen renders its content only.
- Every call to the API lives in `apps/web/src/api.ts`. A component never calls `fetch`.
- Each feature gets `apps/web/src/features/<ID>/`. The route file under `src/app/` stays thin
  and imports the screen from there, so two pairs never change the same file.
- Only env names that start with `NEXT_PUBLIC_` reach the browser. Never give a secret such a name.
  (The old `VITE_` prefix no longer works.)
- `apps/web/next.config.ts` loads the `.env` at the root of the code repo, and holds the
  Tailwind loader for Turbopack. Do not remove the `turbopack.rules` block: without it no style is applied.
- Add a shadcn component with `npx shadcn@latest add <name>` inside `apps/web`.
  This shadcn build uses Base UI, so a button that wraps a link takes `render={<Link ... />}`, not `asChild`.

## Links
- Hosted build: none yet
- Repo: AWS CodeCommit `hackathon-2026-team-top-table` (see `npm run setup` in the root repo)
