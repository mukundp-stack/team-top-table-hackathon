# Context and decisions

## Context
`apps/web` was React + Vite (commit `8525782`). This task replaces it with Next.js.

Things to know before you continue:

- The package keeps the name `@toptable/web`, so the npm workspace and the root scripts
  (`dev:web`, `build`, `check`) keep working.
- Every call to the API still lives in `apps/web/src/api.ts`. A component never calls `fetch`.
  This is the rule in `CLAUDE.md` and Next.js does not change it.
- Each feature still gets `apps/web/src/features/<ID>/`. The route file under `src/app/`
  stays thin and imports from the feature folder, so two pairs never edit the same file.
- Next.js reads `.env` from its own folder, but the team rule is one `.env` at the root of
  the code repo. `apps/web/next.config.ts` loads `../../.env` so the rule still holds.

## Decisions
| # | Date | Decision | Why | Who |
|---|---|---|---|---|
| 1 | 2026-12-25 | Replace Vite with Next.js instead of adding Tailwind to Vite or running two web apps | One frontend for nine people. Two web apps in one monorepo confuse a hackathon team | Hardik |
| 2 | 2026-12-25 | Web app moves from port 5173 to port 3000 | Next.js default. Changing it costs more than it gives | Hardik |
| 3 | 2026-12-25 | Browser env names change from `VITE_` to `NEXT_PUBLIC_` | Next.js only exposes `NEXT_PUBLIC_`. The `VITE_` line in `CLAUDE.md` is now stale and Mukund must fix it | Hardik |
| 4 | 2026-12-25 | Scaffold includes app shell, theme and a working health page | Pairs start from a real example, not an empty canvas | Hardik |
| 5 | 2026-12-25 | The UI copies Google Flow: black canvas, raised grey surfaces, pill controls, white primary action | One clear reference stops nine people inventing nine styles | Hardik |
| 6 | 2026-12-25 | Dark is the design, light is kept as a correct counterpart | Flow is dark only, but a demo may land on an unknown screen | Hardik |
| 7 | 2026-12-25 | Monochrome plus one teal accent | Matches Flow and still gives the app an identity | Hardik |
| 8 | 2026-12-25 | All 63 shadcn components installed up front | Nobody needs to stop and add one mid feature, and nobody hand rolls a dialog | Hardik |
| 14 | 2026-12-25 | Three.js with React Three Fiber for the 3D view and the walk | It is the only mature React 3D stack, and r3f v9 supports React 19 | Hardik |
| 15 | 2026-12-25 | The 3D scene reads its colours from the CSS tokens at runtime | A material cannot take a Tailwind class, and this keeps one source of truth for colour | Hardik |
| 16 | 2026-12-25 | The walk is a guided room-to-room view, not free movement | It works with a thumb on a phone, which is how a buyer sees it | Hardik |
| 10 | 2026-12-25 | The first UI is the real TwinNest flow, not a placeholder grid | A placeholder shows an app nobody is building and gets thrown away | Hardik |
| 11 | 2026-12-25 | The plan and the 3D view are drawn as SVG from one sample home | It shows real geometry before the 3D renderer exists, and both views stay in step | Hardik |
| 12 | 2026-12-25 | No screen calls an invented endpoint | The API contract is not agreed. Sample data now, wired when Abhishek's contract lands | Hardik |
| 13 | 2026-12-25 | Motion rules added to `DESIGN.md`: duration and ease tokens, transform and opacity only, reduced motion never overridden | Nine people animating by feel gives nine different apps, and motion harms some people | Hardik |
| 9 | 2026-12-25 | `DESIGN.md` copied into both repos, kept identical by `npm run check:design` | An agent finds it wherever it works; the check stops the two copies drifting | Hardik |

## Tried and dropped
- In `globals.css`, do not put the `.dark` block above `:root`. They have the same specificity,
  so the later rule wins and dark mode silently does nothing. `:root` first, `.dark` second.
- A canvas stays blank until the window is resized unless its parent has a definite size and
  `resize={{ scroll: false, debounce: { scroll: 0, resize: 0 } }}` is passed. Three wrong
  guesses were spent on this before reading the live WebGL state, which found it at once.
- `getComputedStyle` gives a token as `lab(...)`, and Three.js cannot parse it. Reading
  `fillStyle` back does not convert it either, so the scene fell back to hardcoded colours
  and looked the same in both themes. Paint a pixel and read it back instead.
- Never colour a Three.js light with `--foreground`. It inverts with the theme, so in light
  mode every lamp is near black and the whole scene goes dark.
- R3F's `onPointerMissed` fires for a click anywhere in the document, so a list beside the
  canvas clears its own selection on the same click unless the target is checked.
- `<Button render={<Link/>}>` needs `nativeButton={false}`. Without it Base UI warns and the
  element loses native button semantics, which breaks forms and screen readers.
- Do not test the dev server on `127.0.0.1` without `allowedDevOrigins` in `next.config.ts`.
  Next 16 blocks the cross origin dev request, HMR fails, the page never hydrates and client
  effects never run. The screen then sits on its loading state forever and looks like a bug.
- Do not write `apps/web/next.config.ts` by hand without the `turbopack.rules` block.
  `create-next-app` puts the Tailwind v4 loader there. Without it the app builds and runs,
  but no style is applied and the page looks like plain HTML.
- `<Button asChild><Link/></Button>` does not work. This shadcn build uses Base UI, not Radix.
  Use `<Button render={<Link href="..." />}>Text</Button>`.

## Change log
_Newest first. One line for each change: date, who, what._

- 2026-12-25, Hardik, 3D renderer added to the view and walk screens, with the 3D rules in DESIGN.md section 10.
- 2026-12-25, Hardik, TwinNest flow built: my homes, upload, check, 3D view, walk, outside. Motion rules added to DESIGN.md. App renamed to TwinNest.
- 2026-12-25, Hardik, Design system added: Flow style tokens, 63 shadcn components, app shell, `/design` page, `DESIGN.md` in both repos.
- 2026-12-25, Hardik, Next.js 16.5.3 + Tailwind 4.3.3 + shadcn/ui in place. `npm run check` and `npm run build` pass. Home, health and theme checked in a browser.
- 2026-12-25, Hardik, Task folder created. Design agreed: Next.js replaces Vite.
