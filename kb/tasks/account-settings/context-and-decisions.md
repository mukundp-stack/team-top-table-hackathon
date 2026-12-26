# Context and decisions

## Findings
- Before: the page saved to `localStorage` only. Language had no effect. The currency list was fixed in the web. The hint "We do not convert prices yet" was old: F12 converts with `GET /conditions/rates`.
- The temperature choice is saved, but no screen reads it yet. F4-F8 has its own metric or imperial switch (`F4-F8/format.ts`).

## Decisions
- The values and the lists come from `GET /settings`. Signed out, or a 401: the browser copy still works.
- A save shows the choice at once. If the API refuses, the old choice comes back with an error.
- Only English exists, so the language list has one item and the box is disabled.

- The `settings` migration stays on the database in `.env`. Hardik merges the code soon, so a server restart on older code does not fail for long.

## Change log
- 2026-12-25: Built API, migration, tests and screen. Checked in the browser: Feet stays after the browser copy is cleared. Ran `alembic upgrade head` on the database in `.env`, which is a remote server, not localhost. So revision `settings` is there before `main` has the code. Also dropped and recreated `twinnest_test` on that server, because it had no `credit_history` table and every test failed at setup.
- 2026-12-25: Committed `f429abe` on `feat/projects-hardik`, with only the settings lines. The uncommitted overview work in the same files stays out.
