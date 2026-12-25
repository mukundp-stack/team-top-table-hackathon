# API security

- **Goal:** Give the API the standard security rules, and give the team rules for new endpoints.
- **Owner:** ABZig
- **Status:** Done. Merged into `main` of the code repo
- **Updated:** 2026-12-25

## Where the code is
`main` in the code repo, commit `31f79b3`. Main file: `apps/api/app/security.py`.
Also changed: `main.py`, `config.py`, `Dockerfile`, `docker-compose.yml`, both `.env.example`
files, `README.md`, and the new package `slowapi`.

## Next steps
1. Tell the team: run `npm run setup` after the pull, because of the new package.
2. When we choose a host, set the production values (see `open-questions.md`).

## How to run or check it
`npm run dev`, then `curl -i localhost:8000/health`. You must see `x-content-type-options: nosniff`.
Send more than 120 requests in one minute: the API answers 429.

## Files
| File | What it holds |
|---|---|
| `context-and-decisions.md` | Findings, decisions, change log |
| `open-questions.md` | Questions and answers |
