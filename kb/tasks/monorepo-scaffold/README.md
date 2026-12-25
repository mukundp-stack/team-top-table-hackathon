# Monorepo scaffold

- **Goal:** one code repo with a web app and an API that start together and talk to each other, ready for feature work.
- **Owner:** hardikd-zignuts
- **Status:** Done
- **Updated:** 2026-12-25

## Where the code is
Code repo, commit `8525782`, branch `main`. Not pushed yet.

```
package.json          npm workspaces root, scripts for both apps
apps/web/             React + Vite + TypeScript, port 5173
apps/api/             FastAPI with uv, port 8000
docker-compose.yml    optional, runs both in containers
```

## Next steps
1. Push `main` of the code repo, so the team can clone it.
2. Abhishek confirms `kb/05-tech-stack.md`, which now describes this stack.
3. The first pair that builds a feature follows the API contract in `kb/04-api-contract.md`.

## How to run or check it
In the code repo:

```
cp .env.example .env
npm run setup     # npm install, then uv sync for the API
npm run dev       # both apps
npm run check     # type check the web app, import the API
```

The web app at http://localhost:5173 shows whether the API answers.

## Files
| File | What it holds |
|---|---|
| `context-and-decisions.md` | Findings, decisions, change log |
| `open-questions.md` | Questions and answers |
