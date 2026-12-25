# Architect panel

- **Goal:** the screens that the Architect role sees, after the TwinNest prototype version 3, in the current web app.
- **Owner:** hardikd-zignuts
- **Status:** Doing
- **Updated:** 2026-12-25

## Where the code is
Code repo, branch `feat/projects-hardik`. **Not committed yet.**
- `apps/web/src/features/architect-panel/`
- `apps/web/src/app/architect/` (`/architect`, `/architect/projects`, `/architect/add`)
- `apps/web/src/components/shell/sidebar-nav.tsx` and `top-bar.tsx` (menu per role)

## Next steps
1. Commit and push the code.
2. Replace the sample data with the API when the contract is agreed.

## How to run or check it
`npm run dev`, then open `/architect`. Add a plan and use the sample plan. The new row shows "We read the plan" and, after 4 seconds, "Ready to check".

## Files
| File | What it holds |
|---|---|
| `context-and-decisions.md` | Findings, decisions, change log |
| `open-questions.md` | Questions and answers |
