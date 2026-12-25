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
