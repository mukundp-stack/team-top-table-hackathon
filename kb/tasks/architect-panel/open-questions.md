# Open questions

## Open
| # | Question | Why it matters | Who must answer | Proposed answer |
|---|---|---|---|---|
| 1 | The project list is feature F17 (Jaydev). Does the Architect "Projects" page belong to it? | Two pairs could build the same list | Hardik, Jaydev | Use one list when F17 lands |
| 2 | Is the project CRUD and plan delete API (see context-and-decisions, 2026-12-25) agreed? | It changes the API contract and the database | Abhishek | Yes, with `edit_plan` as the right |
| 3 | F17 (Jaydev) was to create projects. Does it take over `routers/projects.py`? | Two pairs could build the same endpoints | Jaydev, Hardik | F17 builds on `routers/projects.py` |

## Answered
| # | Question | Answer | Date |
|---|---|---|---|
| 4 | Two migrations had the number `0007` | Solved by Hardik: the plan migration is `0009` now and first checks if the column is there. The shared database is repaired and on `0009`. All of it is in `develop` and `main` (commit dc62767). Harsh replayed the case with the final `main` on local databases: the upgrade works, and so do "Change password" and "Forgot password". No other fix is needed | 2026-12-25 |
| 5 | The conflict in `F19/projects-screen.tsx` | Solved in commit 6b4c1b4: `onChanged` and `showBuilder` are both there | 2026-12-25 |
