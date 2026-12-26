# Code map

Where things are in the code repo (`core/hackathon-2026-team-top-table/`). Read it before you search the code. All paths start at the root of the code repo.

- **Last checked:** 2026-12-25, code repo commit `fb1e412`, design system added after
- Keep one short line for each entry. Write the path, not the code.
- If an entry is wrong, the code is right. Correct the map.
- Each pair changes only the rows of its own feature.

## Run the app
The commands are in `kb/05-tech-stack.md`.

## Folders
| Folder | What is in it |
|---|---|
| `apps/web/` | Web app: Next.js (App Router) + Tailwind CSS + shadcn/ui + TypeScript. Runs on port 3000 |
| `apps/web/src/app/` | Routes: `/` my homes (real plans from `GET /plans`, `features/plan-to-home/my-homes.tsx`), `/upload`, `/check`, `/view`, `/walk`, `/outside`, `/design` (reference only, no menu link), `/roles` (roles and permissions from the code, no menu link), `/health` |
| `apps/web/src/components/ui/` | 63 shadcn components. Generated. Add with `npx shadcn@latest add <name>` |
| `apps/web/src/components/shell/` | The app frame: sidebar, top bar, app bar of a phone, goal composer. Applied once in `layout.tsx`. No view switcher: the menu of the role picks the pages, and the brand opens the first tab of the role. A signed-in person gets no "Sample home" links in the menu (not committed yet) |
| `apps/web/src/components/` | Theme provider, theme toggle and the ripple on theme change (`theme-ripple.ts`) |
| `apps/web/src/components/load-error/` | `LoadError`: the error state of a failed read, with a Lottie house (`lottie-react`). Used by the F19 screens and `Waiting`. Committed, not pushed |
| `apps/web/src/features/plan-to-home/` | The 2D to 3D flow: upload, check, 3D view, walk, outside. Hardik's part |
| `apps/web/src/features/plan-to-home/parts/three/` | The 3D renderer: geometry from the rooms, the scenes, token colours |
| `apps/web/src/features/architect-panel/` | The plan screens: the plan list at `/` (Plans to check), add a plan at `/add`, settings at `/settings` (all roles; the choices are on the account through `GET/PUT /settings` in `apps/api/app/routers/settings.py`, columns on `users`, not committed). No sample data any more |
| `apps/web/src/features/<ID>/` | Web code of one feature |
| `apps/api/` | API: FastAPI with uv. Runs on port 8000 |
| `apps/api/app/routers/` | One file for each feature. Include it in `app/main.py` |

## Features
| Feature | Screen or page | Endpoint and server file | Data |
|---|---|---|---|
| F19 roles and link access (commit 9984be5) | `/projects`, `/projects/<id>/people`, `/team`, `/s/<key>` in `src/features/F19/`. "Invite people" opens `/invitations` in `src/features/invitations/` | `/projects`, `/projects/<id>/people`, `/executives`, `/agents`, `/access`, `/share-links`, `/organizations/<id>/members`, `/shared/<key>` in `routers/access.py` and `routers/share.py` | `app/project_models.py`. Sample people: `npm run db:sample` |
| F10 video clips (code not committed yet) | `/images`, and "Make a video clip" in the section "Images" of the 3D view, in `src/features/F10/` | None. The browser makes the MP4 with `mediabunny` | `clip.ts` uses `hiddenView` of `F11/camera.ts` and `shoot` of `F4-F8/scene.ts`. `path.ts` finds the way through the doors. `pausePhotos` in `F4-F8/photo.ts` stops the slow photos during a clip. `/view?plan=<id>&show=images` opens the section |
| F11 export and share (commit e4251bc) | `/s/<key>`, and "Share" on `/projects`, in `src/features/F11/` | `/share-links`, `/shared/<key>` and `GET`, `PUT /my-copies/<home id>` in `routers/share.py`. The browser makes the pictures. The web server makes the picture for a chat app: `/s/<key>/preview` | `/shared/<key>` has `plans`: the finished plans of the project. `home-in-3d.tsx` puts the `Explorer` of F4-F8 into the page and gives it four optional settings: `start`, `kept`, `onState`, `onSaved`. We ask for the sign-in before a save. The table `account_copies` keeps which copy belongs to an account. `camera.ts` takes the pictures of the rooms with its own hidden `HomeView`, from the points of `positions.ts`. No plan: the sample home `flat-london` |
| F12 unit comparison (commit ecd874b) | `/s/<key>`, "Compare two units", in `src/features/F12/` | `/shared/<key>` gives the plans. The prices use `/conditions/rates` | `buildingOf` in `building.ts` makes one unit from each finished plan, through `toExplorerHome` in `plan-to-home/to-explorer.ts`. `drawing.ts` makes the drawing for `FloorPlan` of `plan-to-home`, without a change there. No plan: `sample-units.ts`. No table has the price of a unit |
| F23 privacy policy (commit ec4504e) | `/privacy` for everybody, `/admin/policy` for the TwinNest admin, in `src/features/F23/` | `GET /policy`, `POST /policy/visits`, `GET /admin/policy`, `PUT /admin/policy/draft`, `POST /admin/policy/publish` in `routers/policy.py`. For a new account: `policy.check(db, number)` first, then `policy.accept(db, user, number)`, in `app/policy.py`. In a form: `<PolicyCheckbox />` | `app/policy_models.py`: `policy_versions`, `policy_draft`, `consents`. The first version is `app/first_policy.json`; the server adds it when it starts |
| F22 plan and payment (not committed yet) | `/billing` in `src/features/F22/`, opened from the account menu | `GET /billing`, `POST /billing/orders`, `POST /billing/verify` in `routers/billing.py`. For other features: `spend` and `refund` in `app/credits.py` | `app/payment_models.py`. Plans and rates: `app/prices.py`. Razorpay: `app/razorpay.py` |
| 2D to 3D (front end) | `/upload`, `/check`, `/view`, `/walk`, `/outside`. The last four open with `?plan=<id>` only. Without it they show "No plan selected" (not committed yet) | `/plans`, see the next row | `src/features/plan-to-home/with-plan.tsx` opens the plan of the address. `sample.ts` holds only the types and the area sums now: the sample home is gone from these pages. `/view`, `/walk` and `/outside` all open the F4-F8 viewer (`Explorer`), each in its own section (code not committed yet), through `to-explorer.ts` and `plan-explorer.tsx`. `F4-F8/walls.ts` draws the real walls of the plan. `Explorer` takes `sample` and `pagePath`, and `home-panel.tsx` hides a price of 0. The viewer has the sections Walk, Outside, Conditions, Interior (Furniture, Design, Save), Images, Plan. It opens from above in Conditions, on `/view`, `/homes` and `/s`. `parts/stage-nav.tsx` has the three steps before the plan is ready. `F4-F8/section-panels.tsx` has the panels Walk, Images and Plan, `F4-F8/mini-plan.tsx` shows where the person stands (sections not committed yet). `plan-explorer.tsx` gives the viewer `building`, `startAt`, `onSection` (changes the address) and `actions` (the buttons below the name). `outside.tsx` has the panel and the view of Outside for an uploaded plan, and a sample home keeps `home-panel.tsx` (code not committed yet). `scope.ts` and `parts/scope-picker.tsx` ask for unit, floor or building before the reading (commit 2c66415). `F4-F8/device.ts` decides what a slow device is, `photo.ts` starts the photo and `scene.ts` draws fewer points during a move (not committed yet). `plan-home.ts` converts it. `parts/three/geometry.ts` turns it into walls |
| Plan reading (F1, API, commit 3cf769a on `main`) | `/upload`, and `/check` in `plan-correct.tsx` | `/plans` in `apps/api/app/routers/plans.py`. The workflow is `app/plan_workflow.py`, `app/plan_drawing.py` selects the reader (no AI): `app/plan_rules.py` for printed room sizes, `app/plan_regions.py` for every other plan. `app/plan_page.py` separates a page with several plans. `app/plan_scope.py` says if a plan shows a unit or a floor (commit 2c66415). `app/plan_trace.py` finds the real walls and the furniture, `app/plan_ocr.py` reads photos, the sizes are `app/plan_geometry.py` | Table `plans` (`scope`: migration `plan_scope`). Files in S3 through `app/plan_files.py`. Format in `app/home_format.py` |
| Satellite map of the property (F1, not committed yet) | `/outside` (the choice "Area"), and the button "On the map" in the viewer and on `/check` ("About the home", beside the drawing) | No new endpoint. The place and north save with `PUT /plans/{id}/home`, then `POST /plans/{id}/confirm` on a finished plan. The place search goes from the browser to Mapbox (`searchPlaces` in `api.ts`) | `src/features/plan-to-home/parts/map/`: `property-map.tsx` is the part for a screen, and its `usePlacing`, `PlaceMap` and `PlaceControls` let the map and its controls stand apart, as in Outside (code not committed yet), `satellite-map.tsx` is the map, `building-layer.ts` draws the Three.js model in the map, `place-search.tsx` is the search. `plan-on-map.ts` has the distances and the name of the address (with tests). Needs `NEXT_PUBLIC_MAPBOX_TOKEN` |
| Projects CRUD and plan delete (commit dc62767) | `/projects` (New project, menu on each card), `/projects/<id>` in `src/features/projects/`. Plan delete on `/` and the project page (`features/projects/plan-row.tsx`). "Attach a plan" on the project page: `features/projects/attach-dialog.tsx`, own plans only, uses `PATCH /plans/{id}` (not committed yet) | `POST /projects`, `GET/PUT/DELETE /projects/{id}` in `apps/api/app/routers/projects.py`. `PATCH` and `DELETE /plans/{id}` in `routers/plans.py` | `plans.project_id` (migration 0009, was 0007). Files of a deleted plan: `delete_folder` in `app/plan_files.py` |
| Pages of every list (`commit faab168`, waits for Abhishek) | `/` (plan list), `/projects`, `/team`, `/leads`, `/invitations`, `/admin/approvals`: pager `src/components/list-pager.tsx`, address state `src/hooks/use-list-params.ts`, loading `src/hooks/use-paged.ts`. Sidebar collapse kept by `src/hooks/use-stored-flag.ts` | `?page=&size=` on every list, total in `X-Total-Count`: `apps/api/app/pagination.py`. Server filters on leads, invitations, businesses, plans | None |
| Overview dashboard for owner and admin (commit 61dc3c5 on `feat/overview-hardik`, not pushed) | `/overview` in `src/features/overview/overview-screen.tsx`: totals, day-by-day area chart (visits, leads, plans added), plans by status (donut), leads by status (bars), team by role. 7, 30 or 90 days. Owner and admin who open `/` are sent here (`app-shell.tsx`) | `GET /overview?days=&tz=` in `apps/api/app/routers/overview.py`. Role check `business_admin` (owner or admin of an approved business). Test `tests/test_overview.py` | Reads `plans`, `projects`, `leads`, `events`, `memberships`. No new table |
| Overview dashboard for the TwinNest admin (not committed yet) | `/admin/overview` in `src/features/overview/platform-overview-screen.tsx`, first page of the platform admin (menu "Overview", brand link). Totals, day-by-day chart (sign-ups, businesses, plans, payments), businesses and plans by status, people by role, most active businesses. Shared chart parts of both dashboards: `src/features/overview/parts.tsx` | `GET /admin/overview?days=&tz=` in `apps/api/app/routers/overview.py`, `platform_admin` check | Reads `organizations`, `users`, `memberships`, `plans`, `projects`, `leads`, `events`, `payments` (paid, by `paid_at`; amount in the smallest unit, one row per currency) |
| Units of a project and the saved answers of "Add a plan" (F17) (commit d2e51fb on `feat/projects-hardik`) | `/projects/<id>`, "Units" in `src/features/projects/units-section.tsx` and `unit-dialogs.tsx`. `/add` saves the answers after the upload. Cards show the state of the plans (`use-project-plans.ts`, `plan-states.tsx`), tabs in `project-tabs.tsx`. The picture on a project card is `building-art.tsx`: one floor for each plan, in the colour of its state (not committed yet) | `GET /projects/{id}/units`, `PUT /projects/{id}/details`, `PUT` and `DELETE /projects/{id}/units/{unitId}`, `PUT /projects/{id}/prices` (not for an architect) in `apps/api/app/routers/units.py` | Tables `project_details`, `project_units` in `app/project_models.py`. A plan makes its units one time |
| Saved design of a plan (F7) (commit d2e51fb on `feat/projects-hardik`) | `/view?plan=<id>`, section "Interior", "Save", in `src/features/F4-F8/save-panel.tsx`. `plan-design.ts` puts the saved design on a plan that changed later. "Save image" is in the section "Images": `ImagesPanel` in `section-panels.tsx`, `saveImage` in `explorer.tsx` (both sections not committed yet) | `GET` and `PUT /plans/{id}/design` in `apps/api/app/routers/designs.py`. The last save wins | Table `plan_designs` in `app/project_models.py` |
| Interior of the 3D view (new layout, code not committed yet) | Section Interior of the viewer: Furniture, Colours and floors, Save | None | `furniture-panel.tsx` and `design-panel.tsx` in `src/features/F4-F8/`. `parts.tsx` has the shared pieces `Segments`, `Part`, `Extras` and `Extra`. `above()` in `scene.ts` looks down on one room |
| Real walking and the 3D building (new version, code not committed yet) | Section Walk (W A S D, arrows, a tap on the floor, a joystick on a touch screen; walls and furniture stop you) and section Outside (unit or floor, building, area) | None | `F4-F8/scene.ts` moves the person with `moveOnFloor` of `parts/three/walk.ts`. `parts/three/building.ts` has `floorParts`, the parts of one floor for `building-scene.tsx` and for the map (`walk.ts` and `building.ts` have tests). `parts/joystick.tsx`. All in `src/features/plan-to-home/`. `parts/known-size.tsx` on `/check` asks for one wall when the plan prints no sizes |
| Plans page with the upload bar: architect, individual (commit 40079d3) and executive (commit 787c7be), on `feat/projects-hardik`. The first page of the executive stays Today | `/` for a role with "Plans" in its menu (`role-menu.ts`): `create-home.tsx` in `src/features/architect-panel/`, with `plan-composer.tsx` (name, file, Start), `plan-card.tsx` (names its project and adds a plan to one: `features/projects/plan-project.tsx`, not committed yet) and `liquid-background.tsx` (WebGL shader, token colours). `plans-home.tsx` selects this page or the plan list | `GET /plans`, `POST /plans`, and `GET /plans/{id}` for the drawing on each card | File types and size: `plan-to-home/plan-file.ts`, also used by `/upload` |
| Plan screens (was the Architect panel, commit f50e9c5) | `/` (Plans to check: the real `GET /plans` list, start page of the architect and the individual; agent, buyer and platform admin are sent to their first page by `components/shell/app-shell.tsx`), `/add` (Add a plan), `/settings` (one settings page for every role) | `/add` sends the file to `POST /plans` and opens `/check?plan=<id>`. `/architect` and every `/architect/...` route are gone, with `store.ts` and the sample screens | None |

The example to copy is the health screen: `apps/web/src/app/health/page.tsx` reads `GET /health` and shows loading, success and error.

## Shared parts
_Code that more than one feature uses. Ask before you change it._

| What | File | Used by |
|---|---|---|
| Every call to the API | `apps/web/src/api.ts` | The whole web app. Do not call `fetch` in a component |
| The shell: header, nav, theme | `apps/web/src/app/layout.tsx` | Every screen |
| Tailwind and the design tokens | `apps/web/src/app/globals.css` | The whole web app. Rules in `DESIGN.md` |
| The app frame. Below `md` an app bar at the bottom replaces the side menu, and "More" opens a sheet with the rest (not committed yet). `splitForAppBar` in `role-menu.ts` picks the tabs | `apps/web/src/components/shell/app-shell.tsx`, `app-bar.tsx` | Every screen |
| Account menu on the avatar (settings, help, look, sign in or out) and the help dialog. Committed, not pushed | `apps/web/src/features/auth/account-menu.tsx`, `apps/web/src/components/shell/help-dialog.tsx` | Both top bars; `help-dialog.tsx` also the Architect settings page |
| One frame for every view (DESIGN.md section 16). The side menu shows the links of the role, from `role-menu.ts` | `apps/web/src/components/shell/sidebar-nav.tsx` (the "Plans to check" count reads `GET /plans`, not committed), `top-bar.tsx`, `app-shell.tsx` | Every screen |
| The TwinNest logo, and the logo with the name (links home) | `apps/web/src/components/shell/logo.tsx`, `brand.tsx` | Top bar |
| The page loading state, a word that fills with light. It fills its space, not the frame. Pages start with the last known user (`knownMe` in `api.ts`), so a page switch shows no loader. Not committed yet | `apps/web/src/components/fill-loader.tsx` | `Waiting` in `features/auth/parts.tsx` |
| Layout of `/login`, `/signup` and `/invite`: the form, with a sample home beside it. Not committed yet | `apps/web/src/features/auth/parts.tsx` (`AuthScreen`), `showcase.tsx`; `home-art.tsx` draws the plan that rises into the home | The three visitor screens |
| Form field errors. Every form uses it. Not committed yet | `apps/web/src/hooks/use-form-errors.ts` | All forms |
| The skeleton of each page layout. Each `app/**/loading.tsx` uses it. Not committed yet | `apps/web/src/components/page-skeleton.tsx` | Every route |
| `cn()`, the class name helper | `apps/web/src/lib/utils.ts` | Every shadcn component |
| Root `.env` loading, Tailwind loader | `apps/web/next.config.ts` | The whole web app |
| App and CORS setup, router list | `apps/api/app/main.py` | The whole API |
| Security rules, error format, `costly_limit` | `apps/api/app/security.py` | The whole API. Rules in `SECURITY.md` |
| The server (EC2): API and PostgreSQL in Docker | `docker-compose.prod.yml` | The hosted API. The image runs `alembic upgrade head` before the API starts (`apps/api/Dockerfile`, commit 9b45e59). Steps in `README.md` of the code repo |
| Settings from `.env` | `apps/api/app/config.py` | The whole API |
| At startup, logs whether the database answers and is on the newest migration. Not committed | `apps/api/app/db_status.py`, called in `lifespan` of `app/main.py` | The whole API |
| Role rules: what each role can do (F19, commit 0697620) | `apps/api/app/permissions.py` | `access.py`, invitations |
| Access check for an endpoint: `Depends(ProjectFor(Action.X))` (F19, commit 0697620) | `apps/api/app/access.py` | Every endpoint with a project or a business |
| Tables for projects, their people and links (F19, commit 0697620) | `apps/api/app/project_models.py` | F11, F17, F19 |
| Modules of each role and their addresses. A new page of a module needs no change here. A page with a different address needs a line in `BELONGS_TO` (F19, commit 9984be5). `firstPage` is the page after sign-in, `settingsPage` the settings link of the account menu (commit 12abb91). `PLAN_PAGES`: only a role that can add a plan opens them (commit e2264b8) | `apps/web/src/components/shell/role-menu.ts` | The menu of the signed-in person |
| What each role may do, for hiding buttons: `can(role, action)`, `rolesToInvite(role)`. A copy of `permissions.py`; `permissions.test.ts` pins the table of `kb/15-roles-and-permissions.md`. Commit 12abb91 | `apps/web/src/lib/permissions.ts` | Role menu, Projects, Team, Leads, invitations, `/roles` |
| Root scripts (`dev`, `setup`, `check`) | `package.json` | Everybody |

## Traps
_Things that look right and are wrong._

- `Toaster` is in `apps/web/src/app/layout.tsx` (commit d2e51fb on `feat/projects-hardik`), so `toast.add(...)` from `components/ui/toast.tsx` works on every screen.
- The migration `units_and_designs` (three new tables, on `feat/projects-hardik`; its right order is in commit 2c4e269, not pushed yet) follows `lead_history_dates`. Until it runs on a database, "Units" and "Save to this home" show an error there, and the rest works.
- The last migration of `develop` is `f23_privacy_policy` (commit 375ae63). It follows `0010` (two-step sign-in). A new account needs its tables, so run `npm run db:migrate` on your laptop after the pull. The server runs it by itself at a deployment.
- Two migrations with the same number stop `npm run db:migrate`, and then the API of the server does not start. Look for the last migration of `develop` just before you merge: `uv run alembic heads` in `apps/api`. Since Fri 9:14 PM it is `f22_rates` (credits, Het), after `0009`, `f22_payments` and `f22_prices`. A new migration follows that one. Not committed yet: `settings` (account settings, Hardik) follows `f22_rates`.
- A database that already has a different migration with the same number skips the new one **without an error**. This happened with `0007` on the shared database; Hardik repaired it. Do not run a migration on the shared database before it is in `main`: the server runs `alembic upgrade head` at each start, and it stops with "Can't locate revision" when the database is newer than its code.
- A branch with its own migrations has a second "last" migration after the merge with `develop`, and then the API of the server does not start. Merge `develop` into your branch, run `uv run alembic merge heads -m "join <feature>"` in `apps/api`, and commit the new file. Do not change the numbers by hand when a database already ran your files: that database then skips the files of the others without an error. Tested with `payments-het`: its first migration starts after `0008`, the same as `0009`.
- The API packages do not install on Python 3.14, because the version of `onnxruntime` in our lock file has no build for it. Run `uv sync --python 3.12` one time in `apps/api`. The server uses 3.12 too. Then `npm run dev` works as before.
- A new endpoint with no role check fails `tests/test_every_endpoint_has_a_check.py`. The top of that file says how to correct it.

- npm workspaces hold only `apps/web`. The API is Python, so `npm install` does not touch it. Use `npm run setup:api` (uv).
- Next.js reads `.env` from `apps/web/`, not from the repo root. `apps/web/next.config.ts` loads the root `.env` on purpose. Do not remove that.
- A browser variable must start with `NEXT_PUBLIC_`, or Next.js drops it. The old `VITE_` prefix does nothing now.
- Do not rewrite `apps/web/next.config.ts` without the `turbopack.rules` block. It holds the Tailwind v4 loader. Without it the app still builds and runs, but no style is applied.
- This shadcn build uses Base UI, not Radix. A button that wraps a link takes `render={<Link href="..." />}`, not `asChild`.
- `CORS_ORIGINS` must list the web origin. It is `http://localhost:3000` now, not 5173.
- In `globals.css`, `:root` must come before `.dark`. They have the same specificity, so a `.dark` block placed above `:root` is silently ignored and dark mode does nothing.
- Do not write a raw colour anywhere. `DESIGN.md` is binding. The live reference is `/design`.
- Three accents now: `accent` teal, `accent-2` violet, `accent-3` blue. They stand for
  categories and always sit next to a word. Status stays `success` / `warning` / `destructive`.
- `src/features/plan-to-home/room-kind.ts` is the one place that decides what a room is for.
  The plan colour and the 3D floor material both read it.
- A `Button` that renders a `Link` needs `nativeButton={false}`, or Base UI drops the button semantics.
- `plan-to-home` calls the API only for a real plan (F1, on `feature/2d-to-3d-abhishek`). Without `?plan=` it shows "No plan selected", and the steps after Upload are not links (not committed yet).
- A 3D material cannot take a Tailwind class. Read colours with `useTokens()`, and convert
  them by painting a pixel: a browser gives `lab(...)`, which Three.js cannot parse, so a
  naive conversion silently falls back and looks identical in both themes.
- In a Mapbox layer, use `MeshLambertMaterial`. The map gives no camera position, so a material with reflections shows false white streaks.
- `PropertyMap` needs a parent or a class with a definite height, such as `h-full`. With only `min-h-full` the satellite map has a height of 0 and stays blank, with no error.
- Never colour a light with a token. `--foreground` inverts, so light mode goes black.
- Three.js is about 240 KB gzipped. Load a scene with `next/dynamic` and `ssr: false`.
- A canvas needs a parent with a definite size and `resize` debounce 0, or it stays blank
  until the window is resized.
- Do not use `SlowAPIMiddleware`. With this FastAPI version it does not find the routes of an
  included router, so it limits nothing and gives no error. `security.py` has its own middleware.
- `npm run check` fails on a fresh clone with "Cannot find name 'LayoutProps'". Next.js makes that
  type. Run `npm run dev` once, then run the check again.
- Next.js cuts a request to `/api` at 10 MB, and then an upload hangs with no error. `proxyClientMaxBodySize` in `apps/web/next.config.ts` raises it to 25 MB. Keep it equal to `MAX_BODY_MB`.
- `apps/web/.env` wins over the root `.env` for the web app. Its `API_PROXY_TARGET` decides which API `/api` reaches. The hosted API has no `/plans` yet.
- `DATABASE_URL` with the host `db` works only inside Docker. On a laptop the host is `localhost:55432`.
