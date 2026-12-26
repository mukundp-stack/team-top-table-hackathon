# Architect panel

- **Goal:** the screens that the Architect role sees, after the TwinNest prototype version 3, in the current web app.
- **Owner:** hardikd-zignuts
- **Status:** Doing
- **Updated:** 2026-12-26

## Where the code is
Code repo, branch `feat/projects-hardik`. `commit 8a5dd80`, pushed. The top bar across the full width is commit 40ac8a8. The merge of develop is commit f0b0cb5, pushed. The project page, settings, the one frame for every view and the account menu are committed, not pushed.
- `apps/web/src/features/architect-panel/`
- `apps/web/src/app/architect/` (`/architect`, `/architect/projects`, `/architect/add`, `/architect/check`, `/architect/finish`, `/architect/project`, `/architect/settings`)
- `apps/web/src/features/plan-to-home/plan-check.tsx` and `parts/screen.tsx` (optional props, so the check screen works inside the panel)
- `apps/web/src/components/shell/sidebar-nav.tsx`, `top-bar.tsx`, `app-shell.tsx` and `account-menu.tsx` (one frame for every view)

## Next steps
1. Commit and push the new start page of the architect (`create-home.tsx` and its parts, not committed yet). Ask Hardik first.
2. Replace the sample data with the API when the contract is agreed. Done for the flow "Add a plan" to "Check" to "3D view": real data only, no sample button, no sample queue or sample projects on `/architect`. `/architect/projects`, `/architect/check`, `/architect/finish` and `/architect/project` still use `store.ts`.
3. Commit the code repo changes (ask Hardik first).
4. Get the OK of Abhishek for the project CRUD and plan delete API, and copy it into `kb/04-api-contract.md`.

## How to run or check it
`npm run dev`, then open `/architect`. Add a plan and use the sample plan. The new row shows "We read the plan" and, after 4 seconds, "Ready to check". Then check the plan, create the 3D view, finish the project, and see it under Projects.

## Files
| File | What it holds |
|---|---|
| `context-and-decisions.md` | Findings, decisions, change log |
| `open-questions.md` | Questions and answers |
- 2026-12-25, hardikd-zignuts: moved the Architect view to the Home view frame. `npm run check` passes. Committed in the code repo on `feat/projects-hardik`, not pushed.
- 2026-12-25, hardikd-zignuts: "Add a plan" calls `POST /plans` (up to 50 MB, PDF or image), and "My homes" (`/`) lists `GET /plans`. `npm run check` passes. Not checked in a browser: the screens need a sign-in. Commit f50e9c5 on `feat/projects-hardik`.
- 2026-12-25, hardikd-zignuts: migration 0006 applied to the hosted database, so a local API with that database can save plans.
- 2026-12-25, hardikd-zignuts: `/architect` (Plans to check) lists the real plans from `GET /plans`, each with its next step. The sample queue and sample projects stay below, with a label. The count in the side menu still counts only the sample queue. `npm run check` passes. Not checked signed in. Commit f50e9c5 on `feat/projects-hardik`.
- 2026-12-25, hardikd-zignuts: the count next to "Plans to check" in the side menu adds the real plans to check or failed (`usePlansWaiting` in `plan-to-home/use-plans.ts`, used in the shared `sidebar-nav.tsx`). It asks the API once for each page, only for a role with that link. `npm run check` passes. Commit f50e9c5 on `feat/projects-hardik`.
- 2026-12-25, hardikd-zignuts: the flow from `/architect` uses only the API. Removed "Use the sample plan" from `/architect/add`, and the sample queue and sample projects from `/architect`. The floors and the unit floor of "Add a plan" now reach the home: kept on the device (`plan-to-home/start-facts.ts`) and saved with `PUT /plans/{id}/home` when the check screen has a home. The check screen names "Plans to check" and links to `/architect/add` for an architect. Checked in the browser with pages 27 to 31 of the Vision Ventilla brochure: 10 plans found, Block B read with 14 rooms, floors 13 and floor 3 saved, 3D view opens. `npm run check` passes. Commit f50e9c5 on `feat/projects-hardik`.
- 2026-12-25, hardikd-zignuts: added project create, open, change and delete (`routers/projects.py`), plan rename, move and delete, and `projectId` on plans (migration 0007, applied to the hosted database). Web: "New project", a menu on each project card, a project page `/projects/<id>` with its real plans, a project list in "Add a plan", and delete on each plan. 95 API tests and `npm run check` pass. Checked in the browser: create, add a plan into it, delete the plan, rename, delete the project. Waits for the OK of Abhishek. Commit f50e9c5 on `feat/projects-hardik`.
- 2026-12-25, hardikd-zignuts: no role path any more. The plan list (Plans to check) is at `/` and is the start page of the architect; agent, buyer and platform admin who open `/` go to their own first page. `/architect/add` is now `/add`, the architect settings are the shared `/settings` of every role. Deleted `/architect`, `/architect/projects`, `/architect/project`, the sample `store.ts` and the screens that used it. `role-menu.test.ts` checks every role (86 web tests pass, `npm run check` passes). Checked in the browser as an architect: `/`, `/add`, `/settings`, and `/architect` gives 404. Not checked in the browser with the other roles. `DESIGN.md` section 16 still names `/architect/check` as an example (Abhishek's file). Commit f50e9c5 on `feat/projects-hardik`.
- 2026-12-26, hardikd-zignuts: one flow to add a plan, for every role. The old steps of `/add` are gone; `/add` redirects to `/upload`. See "One flow to add a plan" in `context-and-decisions.md`. Code: commit 242e5ac on `feat/projects-hardik`.
- 2026-12-26, hardikd-zignuts: removed the page `/upload`; it redirects to `/`. Code not committed yet.
