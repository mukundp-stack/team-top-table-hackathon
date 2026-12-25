# Account settings

- **Goal:** The `/settings` page keeps its choices on the account, not only in the browser, and reads its lists from the API.
- **Owner:** hardikd-zignuts
- **Status:** Doing. Code ready, not committed
- **Updated:** 2026-12-25

## Where the code is
Branch `develop` of the code repo, not committed.

- API: `apps/api/app/routers/settings.py` (`GET /settings`, `PUT /settings`), four columns on `users` in `app/models.py`, migration `alembic/versions/settings_of_a_person.py` (revision `settings`, after `f22_rates`), tests `tests/test_settings.py`.
- Web: `getAccountSettings` and `saveAccountSettings` in `src/api.ts`; the store in `src/features/architect-panel/settings.ts`; the screen in `settings-screen.tsx`; F12 `compare-units.tsx` takes its currency list from the store (`useCurrencies`).

## Next steps
1. Decide about the database in `.env`: the migration `settings` already ran on it (see the change log).
2. Commit, merge into `main` with the migration, and tell the team.
3. Abhishek adds `/settings` to `kb/04-api-contract.md`.

## How to run or check it
`uv run pytest tests/test_settings.py` in `apps/api`. Open `/settings`, change "Sizes in", clear `twinnest-settings` in local storage, reload: the choice stays.

## Files
| File | What it holds |
|---|---|
| `context-and-decisions.md` | Findings, decisions, change log |
| `open-questions.md` | Questions and answers |
