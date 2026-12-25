# Open questions

## Open
| # | Question | Why it matters | Who must answer | Proposed answer |
|---|---|---|---|---|
| 1 | Is the page format (query `page`, `size`; headers `X-Total-Count`, `X-Page`, `X-Page-Size`, `X-Status-Counts`) OK for the contract? | It is a contract change (CLAUDE.md rule 3) | Abhishek | Yes: it does not change the body, so old clients keep working |
| 3 | The shared database says migration `0007` but holds the plan-to-project column, not the email links of develop | `alembic upgrade head` would skip the email links, and develop's code then fails | Hardik | `alembic stamp 0006`, then `alembic upgrade head` |
| 2 | The lead search on the server finds the id of a sample home (`flat-london`), not its name from the web app ("Riverside flat") | Before, the browser searched that name | Dipali (F20) | Accept: sample homes are for the demo. Or send the names of the sample homes from the API |

## Answered
| # | Question | Answer | Date |
|---|---|---|---|
