# 05. Tech stack

- **Owner:** Abhishek

| Part | Choice | Version | Notes |
|---|---|---|---|
| Front end | React + Vite + TypeScript, in `apps/web` | React 18, Vite 6, TypeScript 5.6 | Port 5173 |
| Back end | FastAPI (Python), in `apps/api` | FastAPI 0.115 or newer, Python 3.10 or newer | Port 8000, packages with uv |
| Database | None yet | | Add one when a feature needs stored data |
| AI | Not chosen | | |
| Hosting | Not decided | | |

The stack is in the code repo, commit `8525782`. Abhishek has not confirmed it yet.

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

## Links
- Hosted build: none yet
- Repo: AWS CodeCommit `hackathon-2026-team-top-table` (see `npm run setup` in the root repo)
