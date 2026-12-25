# Open questions

## Open
| # | Question | Why it matters | Who must answer | Proposed answer |
|---|---|---|---|---|
| 1 | The project list is feature F17 (Jaydev). Does the Architect "Projects" page belong to it? | Two pairs could build the same list | Hardik, Jaydev | Use one list when F17 lands |
| 2 | Is the project CRUD and plan delete API (see context-and-decisions, 2026-12-25) agreed? | It changes the API contract and the database | Abhishek | Yes, with `edit_plan` as the right |
| 3 | F17 (Jaydev) was to create projects. Does it take over `routers/projects.py`? | Two pairs could build the same endpoints | Jaydev, Hardik | F17 builds on `routers/projects.py` |
| 4 | Two migrations have the number `0007`: `0007_plan_project` (Hardik, already on the hosted database) and `0007_email_links` (Jaydev, in `develop` and `main`) | Harsh replayed it on local test databases. The hosted database skips `email_links` without an error. Then sign-in works, but "Change password" gives an error 500 and "Forgot password" sends no email. With both files in one folder, `alembic upgrade head` stops with "Multiple head revisions", and the API of the server does not start | Hardik, Jaydev | **New, simpler fix. Tested, not pushed yet:** one file `0009_plan_project.py` in `develop` and `main`. It adds only what is missing in a database, so nobody runs a command on the hosted database, and the order of the deploys does not matter. The older steps with `alembic downgrade` are not needed (they do no harm). Hardik: merge after that file is in `develop`, and delete `0007_plan_project.py` in the same merge. **Do not only rename the old file to `0009`:** on a laptop that works, but on a local copy of the hosted case the upgrade stops with "column project_id already exists", so the API of the server does not start |
| 5 | `F19/projects-screen.tsx` has one conflict between `feat/projects-hardik` and `develop` | Jaydev added the name of the builder on the card of an agent (`showBuilder`) | Hardik | Keep both: `onChanged` and `showBuilder`. Tested by Harsh: with both, the joined code passes the type check, 85 web tests and 620 API tests |

## Answered
| # | Question | Answer | Date |
|---|---|---|---|
