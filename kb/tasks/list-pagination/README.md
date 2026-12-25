# Pages for every list, and a sidebar that stays collapsed

- **Goal:** every list endpoint sends its rows in pages, and every list screen keeps its page, page size, search and filter in the address, so a reload, the back button and a shared link show the same page. The sidebar keeps its collapsed state after a reload.
- **Owner:** hardikd-zignuts
- **Status:** Doing
- **Updated:** 2026-12-25

## Where the code is
Code repo, branch `feat/projects-hardik`: `commit faab168` (pages, sidebar, and the removal of `/design`, `/health`, `/roles`, `/home`, `/homes/[id]/builder`, `/architect/check`, `/architect/finish` that Hardik made), merged with develop in `commit 6b4c1b4`. Pushed.
- API: `apps/api/app/pagination.py` (new), used in `routers/plans.py`, `access.py` (projects, members), `auth.py` (businesses), `invitations.py`, `leads.py`. `security.py` lets the browser read the page headers (CORS `expose_headers`). Tests: `tests/test_pagination.py`.
- Web: `src/hooks/use-list-params.ts` (page, size, `q`, `status` in the address; `useSearchBox` waits 300 ms), `src/hooks/use-paged.ts`, `src/components/list-pager.tsx`, the `getXxxPage` calls in `src/api.ts`. Used on `/`, `/architect`, `/projects`, `/team`, `/leads`, `/invitations`, `/admin/approvals`. Each of these `page.tsx` has a `Suspense` with its own `loading.tsx`.
- Sidebar: `src/hooks/use-stored-flag.ts`, used in `components/shell/app-shell.tsx`. Key `twinnest.sidebar-collapsed`.

## Next steps
1. Fix the migration version of the shared database (see the change log in `context-and-decisions.md`): `alembic stamp 0006`, then `alembic upgrade head`. Ask Hardik first.
2. Get the OK of Abhishek for the query parameters and headers (contract change), then add them to `kb/04-api-contract.md`.
3. Tell Dipali (F20 leads), Harsh (F19 projects, team) and the owners of invitations and approvals that their filters now run on the server.

## How to run or check it
`npm run dev`. Open `/projects` with more than 12 projects: the pager shows "1–12 of 13", a page link and a page size. Change the size or the page: the address changes, and a reload keeps it. Collapse the sidebar and reload: it stays collapsed.
API: `uv run pytest tests/test_pagination.py` in `apps/api`.

## Files
| File | What it holds |
|---|---|
| `context-and-decisions.md` | Findings, decisions, change log |
| `open-questions.md` | Questions and answers |
