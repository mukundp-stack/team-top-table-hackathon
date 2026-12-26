# Context and decisions

## Context
- All data is sample data in memory. A reload brings back the starting list. No API call.
- "Check the plan" opens `/architect/check`, which reuses the check screen of `plan-to-home`. The store remembers the open job.
- The price, the costs and the executives on "Finish the project" are not stored yet.
- There is no sign-in. The person in the sidebar is a sample.

## Decisions
| # | Date | Decision | Why | Who |
|---|---|---|---|---|
| 1 | 2026-12-25 | Build Plans to check, Add a plan and Projects. Leave out project detail and Settings | Main flow first | Hardik |
| 2 | 2026-12-25 | Menu per role: the address `/architect` selects the Architect menu | Other screens stay as they are | Hardik |

## Tried and dropped
- Dynamic routes (`/architect/check/[job]`): `npm run build` fails, because the shell reads the address outside `<Suspense>`. The panel uses fixed routes.

## Change log
- 2026-12-25, hardikd-zignuts: compared each Architect screen with the local prototype and matched them: page name and Add a plan in the top bar, queue, project cards and pages, settings, finish, and a full-window Check the plan with its own panel. Left out: drawing or moving walls, the map point, the 3D walk after Create 3D view, and Home record. Kept on purpose: the full-width top bar, View as, the step icons and the sample labels. To run the prototype without writing into Proto, set TWINNEST_DATA to a folder outside it.
- 2026-12-25, hardikd-zignuts: added the project page, settings, the menu footer, one queue row per plan, a failed state for a file that is not a real PDF or image, and the chosen file on Check the plan. Decided: the data stays sample data, and the Architect view uses a bottom bar on a phone (other views keep the drawer). The prototype is also in `Proto/TwinNest-prototype-v3/prototype-v3/` on the machine of hardikd-zignuts.
- 2026-12-25, hardikd-zignuts: merged develop. On a phone the menu drawer stays, and the bottom icon bar from commit 0bfe57e (devdZignuts) is removed, because both did the same job.
- 2026-12-25, hardikd-zignuts: committed the panel and the mobile fixes, commit 8a5dd80.
- 2026-12-25, hardikd-zignuts: the app frame fits a phone (side menu as a drawer). Checked the screens at 360px and 375px. The placeholder icons of the home top bar show from `lg` up only.
- 2026-12-25, hardikd-zignuts: completed the Add a plan flow: check, finish the project, list under Projects. Build passes.
- 2026-12-25, hardikd-zignuts: added a "View as" switcher to the top bar, because there is no sign-in yet.
- 2026-12-25, hardikd-zignuts: built the three screens. Check and build pass.
- 2026-12-25, hardikd-zignuts: the Architect view now uses the Home view frame (DESIGN.md section 16). This replaces the page name and Add a plan in the top bar, the phone bottom bar and the menu footer. Add a plan is now in the page header. Account things are in the menu on the avatar. These screens no longer match the prototype frame, on purpose.

## 2026-12-25: real upload in "Add a plan"
- "Start" in `/architect/add` sends each file to `POST /plans`. With two files (shops and homes) it sends two plans, named "<project>, floors with homes" and "<project>, commercial ground floor", and opens the check of the first.
- The floors and the floor of the unit from the wizard are not sent yet. The API takes only `name` and `file`, and the home is empty until the reading ends. The person enters them again on the check screen.
- "Use the sample plan" stays in the sample queue of `store.ts`.
- `/` (My homes) now lists the real plans from `GET /plans` in `features/plan-to-home/my-homes.tsx`. The three sample cards are gone; a link opens the sample home.
- Found: `apps/web/.env` has `API_PROXY_TARGET=https://api.twinnest.homes`, and that server has no `/plans` (404). For F1 work the proxy must point to the local API.

- 2026-12-25: ran migration 0006 (the `plans` table) on the hosted database at the request of hardikd-zignuts. It was on 0005. The table is empty. The hosted API (develop) does not use it yet. The hosted database now answers on port 5432 from outside; Abhishek should know.

## 2026-12-25: project CRUD, plan delete, plan in a project
Asked by hardikd-zignuts. **Changes the API contract: waits for the OK of Abhishek.** `kb/04-api-contract.md` is not changed (rule 4). Copy this block there when it is agreed.

| Endpoint | Request | What it does | Who |
|---|---|---|---|
| `POST /projects` | `{ "name": "text, 1-100", "address": "text, 0-200" }` | 201 with the project (same shape as `GET /projects`). Belongs to the business of the person, or to the individual | Roles with `edit_plan` |
| `GET /projects/{id}` | | The project with `plans`: the plan summaries in it | Anyone who can open the project |
| `PUT /projects/{id}` | `{ "name", "address" }` | Changes the name and the address | `edit_plan` |
| `DELETE /projects/{id}` | | 204. Its plans stay, with `projectId: null`. Its people, emails and share links are deleted | `edit_plan` |
| `POST /plans` | Form: `name`, `file`, `projectId` (optional) | As before; the plan goes into that project | As before |
| `PATCH /plans/{id}` | `{ "name"?: "text", "projectId"?: "id or null" }` | Rename the plan, or move it into or out of a project | The person who added it |
| `DELETE /plans/{id}` | | 204. Deletes the row, the original file and the pages | The person who added it |

- Plan summaries now have `projectId`.
- Errors as usual: 400 wrong input, 403 role, 404 missing or not yours, body `{ "message" }`.
- Decision: no new role action. Creating, changing and deleting a project uses `edit_plan`, the same roles that add plans (owner, admin, architect, executive, individual). An agent cannot. If the team wants a separate right, add an action to `permissions.py` and `kb/15`.
- Decision: deleting a project keeps its plans, so nobody loses a read plan by accident.
- Decision: "Add a plan" asks for the project (a list with "A new project"). A new project is created with the typed name and an empty address, before the upload.
- Migration `0007_plan_project` adds `plans.project_id` (nullable, index, foreign key). Applied to the hosted database on 2026-12-25 at the request of hardikd-zignuts; it was on 0006. Other branches ignore the column.
- Files: `apps/api/app/routers/projects.py` (new), `routers/plans.py`, `models.py`, `plan_files.py` (`delete_folder`), `tests/test_project_crud.py`. Web: `src/features/projects/` (new), `app/projects/[id]/`, `F19/projects-screen.tsx` (New project, card menu), `architect-panel/add-plan-screen.tsx`, `queue-screen.tsx`, `api.ts`, `i18n/en.ts`.
- `F19/projects-screen.tsx` is the file of Harsh (F19). The change adds "New project" and a menu on each card; tell him.

### Start page of the architect (2026-12-25, hardikd-zignuts, not committed yet)
- `/` for an architect is now a create page (`create-home.tsx`): a bar with a name and a plan file, a file drop on the full page, two start cards, and the plans as cards with their drawing. The other roles still get the list (`queue-screen.tsx`). `plans-home.tsx` selects one.
- Decision: the bar sends the file at once with `POST /plans`, with no project and no questions, the same as `/upload`. The check screen asks for the rest. "Set up a full building" opens the steps of `/add`.
- Decision: the background moves all the time, because Hardik asked for it. `DESIGN.md` section 9 says that nothing loops, so this is an exception that Abhishek must know about. It uses token colours, stops when nobody sees it, and is a still picture with reduced motion.
- 2026-12-26, Abhishek: removed the start card "Set up a full building". One card stays: the projects ("My homes" for a person who works alone). `/add` still works, and the project pages link to it. Commit 3f36acf on `main`.
- 2026-12-26, Abhishek: removed the last start card too ("My homes" / "Your projects"). The start page now has the upload bar and the plans. The side menu still opens `/projects` for each of these roles. Commit 7ff96ff on `main`.
- Trap: Next.js keeps a page alive after a change of page, so its state stays. The bar clears itself when the person leaves.
- Checked in the browser as an architect: dark and light, 375px and 1440px, wrong file, Start. The upload answer was a fake one in that check, so no plan was made. Types, lint of the changed files and 140 web tests pass. `npm run check` passes. `npm run build` was not run.

### App bar of a phone (2026-12-25, hardikd-zignuts, code not committed yet)
- Decision: below `md` a bar at the bottom replaces the side drawer, for every role. Hardik chose it. This changes the "No bottom bar" rule of `DESIGN.md` section 16, so Abhishek must know about it.
- Five places at most. Owner, admin, executive and a visitor get four pages and "More", which opens a sheet with the rest. The other roles see all their pages.
- The bar is part of the frame, not fixed over it, so it does not cover a page. Toasts move above it.
- Checked in the browser at 360px and 375px, and the sidebar at 768px and 1280px. The other roles were a fake answer of `/auth/me` in the browser. Not checked on a real phone.

### One flow to add a plan (2026-12-26, hardikd-zignuts, commit 242e5ac on `feat/projects-hardik`)
- Decision (Hardik): the upload bar of the start page is the only way to add a plan. First the file, then the questions on `/check`. Deleted `add-plan-screen.tsx`, `app/add/` and `plan-to-home/start-facts.ts`.
- Decision (Hardik): "Add a plan" opens a dialog on the same page. On a project page the plan goes into that project. On the other pages the project is an optional choice, "No project" first.
- Decision (Hardik): the check page asks the questions that make the units (property type, units on each floor, unit number), only for a plan in a project that has no units from this plan. "No units now" skips it. The units are made after "Create 3D view" succeeds.
- Decision (Hardik): one file for each upload. For a shop floor, add a second plan to the project.
- A plan in a project now needs its floors, and the floor of a unit or a floor, before "Create 3D view", except with "No units now".
- Trap: in a hidden browser pane the change to `/check` waits about 30 seconds, because the page animation does not run there. In a visible pane it took 1.6 seconds.
- Checked in the browser as an executive: upload from a project page, scope Building, the empty answers, 6 units made, Back, and `/add` at 375px. Not checked in the browser: the other roles, the scopes Unit and Floor with units, and a failed save of the units. Types and 217 web tests pass. The API tests and `npm run build` were not run: the API did not change.

### Merge of develop (a91ffe1) into `feat/projects-hardik` (2026-12-26, hardikd-zignuts, commit ffa1aab)
- `add-plan-screen.tsx` stays deleted. Its credit note is not lost: the check page shows it before the person selects unit, floor or building, and only then the credits are taken.
- "Add a plan" on Today opens the same dialog as on the other pages.
- Every dropdown uses `components/choice.tsx` from develop. Nothing uses `ui/native-select.tsx` any more.
- Decision: full screen of the 3D view asks the browser for the whole page, not for the viewer only. A dropdown, a dialog and a toast open outside the viewer, so nobody would see them.
- Types and 227 web tests pass. Seen in the browser as an executive: Today with the dialog, and the 3D view. Not checked: real full screen in a normal browser, and the API tests.
- Decision (2026-12-26, Hardik): the page `/upload` is gone. The first page and the dialog "Add a plan" do the same. `/upload` and `/add` redirect to `/`, and the step "Upload" on the check page has no link. Not committed yet.
