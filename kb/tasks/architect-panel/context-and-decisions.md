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
