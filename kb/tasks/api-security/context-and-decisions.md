# Context and decisions

## Context
- The binding rules for the team are in `SECURITY.md`.
- The rate limit counts in memory. Each server process counts on its own, and a restart clears it.
- Login is not part of this task. It must change `allow_credentials` or `allow_headers` in `security.py`.
- To test from a phone, add the IP address of the laptop to `ALLOWED_HOSTS` and its web address to `CORS_ORIGINS`.
- A wrong host name and a refused CORS preflight answer in plain text, not in the contract format. A normal user does not see them.

## Decisions
| # | Date | Decision | Why | Who |
|---|---|---|---|---|
| 1 | 2026-12-25 | Eight rules for the whole API now, the rest as team rules | The API has only `/health` today | Abhishek |
| 2 | 2026-12-25 | No login or roles here | The branch `roles-permissions-harsh` is for that | Abhishek |
| 3 | 2026-12-25 | Wrong input gives 400, not the 422 of FastAPI | The API contract says 400 | Abhishek, with Claude |

## Tried and dropped
- `SlowAPIMiddleware`: in a test, 5 of 5 requests passed a limit of 3. It does not see the routes of an included router. We use the limiter of slowapi in our own middleware.

## Change log
- 2026-12-25, ABZig, merged into `main`, commit `31f79b3`. The check passes and both apps start.
- 2026-12-25, ABZig, pushed the branch `api-security`, commit `31f79b3`. Not merged.
- 2026-12-25, ABZig, rules written and tested: all rules in a test client, `npm run dev`, and the API image in Docker. Docker Compose was not started.
