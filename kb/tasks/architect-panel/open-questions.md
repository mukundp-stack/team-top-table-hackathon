# Open questions

## Open
| # | Question | Why it matters | Who must answer | Proposed answer |
|---|---|---|---|---|
| 1 | The project list is feature F17 (Jaydev). Does the Architect "Projects" page belong to it? | Two pairs could build the same list | Hardik, Jaydev | Use one list when F17 lands |
| 2 | Is the project CRUD and plan delete API (see context-and-decisions, 2026-12-25) agreed? | It changes the API contract and the database | Abhishek | Yes, with `edit_plan` as the right |
| 3 | F17 (Jaydev) was to create projects. Does it take over `routers/projects.py`? | Two pairs could build the same endpoints | Jaydev, Hardik | F17 builds on `routers/projects.py` |
| 4 | **Before the next deploy and before the merge:** two migrations have the number `0007`: `0007_plan_project` (Hardik, already on the hosted database) and `0007_email_links` (Jaydev, in `develop` since 8:24 PM) | Harsh replayed both cases on a local test database. The hosted database skips `email_links` without an error and goes to `0008`, so "forgot password" fails. After the merge, `alembic upgrade head` stops with "Multiple head revisions", and the API of the server does not start | Hardik, Jaydev | Tested, works: 1. Hardik runs `uv run alembic downgrade 0006` on the hosted database from the branch `feat/projects-hardik`. This removes only `plans.project_id`; the plans stay. 2. Rename the file to `0009_plan_project.py`, with `revision = '0009'` and `down_revision = '0008'`. 3. Merge, then deploy |
| 5 | `F19/projects-screen.tsx` has one conflict between `feat/projects-hardik` and `develop` | Jaydev added the name of the builder on the card of an agent (`showBuilder`) | Hardik | Keep both: `onChanged` and `showBuilder` |

## Answered
| # | Question | Answer | Date |
|---|---|---|---|
