# Open questions

## Open
| # | Question | Why it matters | Who must answer | Proposed answer |
|---|---|---|---|---|
| 1 | Where does the web app run? | If it uses HTTPS, the browser refuses an API without HTTPS | Abhishek | Not decided. `.gitignore` in `develop` mentions Vercel |
| 2 | Which domain name does the API get? | HTTPS needs it | Abhishek | A subdomain that the team controls |
| 3 | Do we need a backup of the database? | It is on one machine only | Abhishek | One `pg_dump` before the demo |
| 5 | When do we move the SQLite tables to PostgreSQL? | We have two databases now. `store.py` says to move them when the team has PostgreSQL | Abhishek | Before the first deploy, so no data must be moved |

## Answered
_Move a question here with its answer and the date. Do not delete it._

| # | Question | Answer | Date |
|---|---|---|---|
| 4 | Which database, and where? | PostgreSQL in Docker, on the same EC2 machine as the API | 2026-12-25 |
