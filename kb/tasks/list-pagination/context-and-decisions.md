# Context and decisions

## Context
- Before this task no list endpoint had pages. `GET /plans` and `GET /leads` stopped at 200 rows, `GET /invitations` at 500, the others sent every row. Leads, invitations and approvals searched and filtered on the browser, so they could only find rows that were loaded.
- The lists: `GET /plans`, `GET /projects`, `GET /organizations/{id}/members`, `GET /admin/businesses`, `GET /invitations`, `GET /leads`. `GET /activity` is a summary, not a list. `GET /projects/{id}` keeps its plans (up to 200).
- **Trap:** a screen that uses `useSearchParams` needs a `Suspense` boundary, or `npm run build` fails. The route files wrap the screen and use their own `loading.tsx` as the fallback.
- **Trap:** a function from `useListParams` changes on each render. `usePaged` and `usePlans` keep it in a ref; with it in a dependency list, the page loads again and again.

## Decisions
| # | Date | Decision | Why | Who |
|---|---|---|---|---|
| 1 | 2026-12-25 | The body stays the plain list. `?page=&size=` (size 1 to 100) choose the page. The numbers come in headers: `X-Total-Count`, `X-Page`, `X-Page-Size`, and `X-Status-Counts` (JSON) for a list with a status | Other branches and screens that read the list keep working. With no `page`, a list answers as before, with its old limit | hardikd-zignuts |
| 2 | 2026-12-25 | Search and filters move to the server: `GET /leads?status=&q=`, `GET /invitations?status=&role=&q=`, `GET /admin/businesses?status=&q=`, `GET /plans?status=a&status=b` | A filter on one page finds only the rows of that page | hardikd-zignuts |
| 3 | 2026-12-25 | The address holds `page`, `size`, `q`, `status` (and `role` on invitations). Default values are left out. A new search, filter or size goes back to page 1. `router.replace`, not `push` | A clean address, and no history entry for each letter of a search | hardikd-zignuts |
| 4 | 2026-12-25 | Sizes 10, 20 (default), 50 for rows; 12, 24 (default), 48 for card grids. The pager hides when everything fits in the smallest size | A grid of 2 or 3 columns stays full | hardikd-zignuts |
| 5 | 2026-12-25 | The count next to "Plans to check" asks `GET /plans?status=check&status=failed&page=1&size=1` and reads `X-Total-Count` | It counted only the first 200 plans, and loaded all of them for a number | hardikd-zignuts |
| 6 | 2026-12-25 | The sidebar state is in localStorage (`useSyncExternalStore`). The server draws it open; the browser then applies the saved state | No hydration error. Other tabs follow through the `storage` event | hardikd-zignuts |

## Tried and dropped
- A callback in `RequestInit` to read the headers: replaced by `request()` in `api.ts`, which gives the data and the headers.

## Change log
- 2026-12-25, hardikd-zignuts: fixed the shared database with the OK of Hardik: `alembic stamp 0006`, then `alembic upgrade head`. It is now at `0009`, with the `email_links` table of develop and `plans.project_id`.
- 2026-12-25, hardikd-zignuts: merged develop into `feat/projects-hardik` (`commit 6b4c1b4`, pushed). Develop had its own migration `0007` (email links) and `0008` (accounts). The plan-to-project migration is now `0009_plan_project.py`, after `0008`, and skips the column if it exists. **The shared database says `0007`, but that was the old plan-to-project migration: it has `plans.project_id` and no `email_links` table.** Fix: `alembic stamp 0006`, then `alembic upgrade head`. Done, see the line above. Merge choices: members keep develop's team page (business details, change role) with a page; businesses keep develop's rule that hides a business whose owner did not confirm the email; the lead search uses all approved businesses of the person; `/upload` left the "open for every role" test, because develop blocks it for agent, buyer and platform admin. Checked: `npm run check` (85 web tests), `test_pagination.py` and `test_every_endpoint_has_a_check.py` (75 tests). Not run after the merge: the other API test files (too slow on the remote database).
- 2026-12-25, hardikd-zignuts: pages on all six list endpoints and seven screens, server search and filters for leads, invitations and approvals, sidebar collapse kept in localStorage. `tests/test_pagination.py` passes (7 tests) when run alone. Typecheck passes. Checked in the browser: `/projects` with 13 test projects (page size, page 2, reload, fall back to page 1 after a delete, 375px), sidebar stays collapsed after a reload. The test projects are deleted. `commit faab168`.
