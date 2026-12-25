# Code map

Where things are in the code repo (`core/hackathon-2026-team-top-table/`). Read it before you search the code. All paths start at the root of the code repo.

- **Last checked:** 2026-12-25, code repo commit `8525782`
- Keep one short line for each entry. Write the path, not the code.
- If an entry is wrong, the code is right. Correct the map.
- Each pair changes only the rows of its own feature.

## Run the app
The commands are in `kb/05-tech-stack.md`.

## Folders
| Folder | What is in it |
|---|---|
| `apps/web/` | Web app: React + Vite + TypeScript. Runs on port 5173 |
| `apps/web/src/` | Components. `main.tsx` starts the app, `App.tsx` is the first screen |
| `apps/api/` | API: FastAPI with uv. Runs on port 8000 |
| `apps/api/app/routers/` | One file for each feature. Include it in `app/main.py` |
| `apps/web/src/features/<ID>/` | Web code of one feature. No folder yet |

## Features
| Feature | Screen or page | Endpoint and server file | Data |
|---|---|---|---|
| _none yet_ | | | |

## Shared parts
_Code that more than one feature uses. Ask before you change it._

| What | File | Used by |
|---|---|---|
| Every call to the API | `apps/web/src/api.ts` | The whole web app. Do not call `fetch` in a component |
| App and CORS setup, router list | `apps/api/app/main.py` | The whole API |
| Settings from `.env` | `apps/api/app/config.py` | The whole API |
| Root scripts (`dev`, `setup`, `check`) | `package.json` | Everybody |

## Traps
_Things that look right and are wrong._

- npm workspaces hold only `apps/web`. The API is Python, so `npm install` does not touch it. Use `npm run setup:api` (uv).
- Vite reads `.env` from the repo root, not from `apps/web/`. See `envDir` in `apps/web/vite.config.ts`.
- A browser variable must start with `VITE_`, or Vite drops it.
