# Design rules

**These rules are binding for every person and every agent that writes UI in this project.**
They are not advice. A screen that breaks a rule here is wrong, even if it works.

- **Reference:** Google Flow (`https://flow.google.com`). Black canvas, soft raised grey
  surfaces, pill shaped controls, one white primary action, one olive accent (the olive of the logo).
- **Where the tokens live:** `apps/web/src/app/globals.css` in the code repo. That file is the
  single source of truth for colour, radius, shadow and spacing.
- **Where the components live:** `apps/web/src/components/ui/` (shadcn/ui, 63 components,
  already installed). The shell is in `apps/web/src/components/shell/`.
- **See it running:** `npm run dev`, then open `/design`. Every token and every pattern in this
  file is on that page.

---

## 1. The twelve rules

1. **Never write a raw colour.** No hex, no `rgb()`, no `oklch()`, no Tailwind palette class
   (`bg-zinc-800`, `text-gray-400`). Only token classes: `bg-surface-2`, `text-muted-foreground`.
   A 3D material cannot take a class, so it reads a token instead: section 10.
2. **Never write a raw radius or shadow.** Use `rounded-lg`/`rounded-2xl`/`rounded-full` and
   `shadow-raised`/`shadow-overlay`/`shadow-float`. No `rounded-[14px]`.
3. **Check `src/components/ui/` before you build anything.** All 63 shadcn components are
   installed. Building your own dropdown, dialog or table is a rule break.
4. **One primary action per screen.** `<Button>` with no variant is the white pill. Everything
   else is `secondary`, `outline` or `ghost`.
5. **Controls are pills.** Buttons, chips, inputs in bars, nav items and icon buttons are
   `rounded-full`. Panels and cards are `rounded-2xl`. Nothing is square.
6. **Dark is the design.** Build and judge every screen in dark first. Light must work, but it
   is the counterpart, not the reference.
7. **Every action gives feedback.** Loading, success and error states are required, not extra.
   Copy the pattern in `src/app/health/page.tsx`.
8. **Colour carries meaning, never decoration.** `accent`, `accent-2` and `accent-3` stand
   for categories, and always next to a word. `destructive`, `success`, `warning` for status.
   Nothing else is coloured.
9. **A component never calls the API.** Every call lives in `apps/web/src/api.ts`. This is also
   a rule in `CLAUDE.md`.
10. **Label every control and keep the focus ring.** Never remove `outline-none` without adding
    `focus-visible:ring-2 focus-visible:ring-ring`.
11. **Everything clickable shows the pointer cursor.** Buttons, cards, rows, chips and
    anything with an `onClick`. Section 14.
12. **Every screen works on a phone, a tablet and a laptop.** A screen that works only on a
    wide window is not done. Section 15.

---

## 2. Colour

### Surfaces — the elevation ladder

| Token | Class | Use it for |
|---|---|---|
| `background` | `bg-background` | The canvas. Pure black in dark. Nothing else is this colour |
| `surface-1` | `bg-surface-1` | Cards, panels, the composer, the toolbar pill container |
| `surface-2` | `bg-surface-2` | Chips, inputs, quiet fills, the layer above a card |
| `surface-3` | `bg-surface-3` | Selected and highest state only |
| `surface-hover` | `hover:bg-surface-hover` | The hover wash on an icon button or nav row |

Go **up** the ladder as an element comes closer to the reader. Never skip from `background` to
`surface-3`. Never put `surface-1` on `surface-1`.

### Roles

| Token | Class | Meaning |
|---|---|---|
| `primary` | `bg-primary text-primary-foreground` | The single main action. White pill, black text |
| `accent` | `text-accent`, `bg-accent` | Links, focus rings, active state, the avatar. The first category |
| `accent-muted` | `bg-accent-muted` | A tint behind accent content. Selection highlight |
| `accent-2` | `text-accent-2`, `bg-accent-2-muted` | The second category. Violet |
| `accent-3` | `text-accent-3`, `bg-accent-3-muted` | The third category, and anything informational. Blue |
| `muted-foreground` | `text-muted-foreground` | Secondary text. Most text on a screen |
| `destructive` | `bg-destructive` | Delete, failure, error |
| `success` | `bg-success` | Passed, healthy, finished |
| `warning` | `bg-warning` | Needs attention, but nothing failed |
| `border` / `border-strong` | `border-border` | Hairlines. `border-strong` on hover only |

### The brand olive

The accent is the olive of the TwinNest logo. It replaced teal on 2026-12-26. **Do not use teal
or another green as the accent.** The values are here only to recognise them. In code, use the class.

| Token | Class | Dark | Light |
|---|---|---|---|
| `accent`, and `ring` for the focus | `text-accent`, `bg-accent` | `#939f6a` | `#606844` |
| `sidebar`, the left menu | `bg-sidebar` | `#10110b` | `#eff1e8` |

- The olive in the logo itself is `#747c5b`. It is too dark for small text on a dark card, so the
  accent is a lighter step of it in dark and a darker step in light.
- `success` stays green. "Booked" and "3D ready" are a status, not the brand.

### The accent family, and when you may use it

Three accents, and they are a **set of categories**, not a set of decorations.

- `accent` olive, `accent-2` violet, `accent-3` blue.
- They sit next to the status roles and never replace them. A thing that passed is
  `success`, a thing that needs attention is `warning`, a thing that failed is
  `destructive`. Never say "finished" in violet.
- Use one when a screen shows **two or more kinds of the same thing** and the kind matters:
  room types, chart series, categories, tabs for different sorts of content. The room kinds
  in `src/features/plan-to-home/room-kind.ts` are the worked example, and they drive both
  the plan and the 3D materials, so one idea is shown the same way twice.
- **Always write the word too.** A violet chip says "Sleeping" on it. Colour on its own
  carries nothing to a person who cannot separate these hues, and rule 8 above is not
  suspended because a screen has three accents instead of one.
- Do not reach for `accent-2` because a screen looks plain. If the colour is not standing
  for a category, the screen does not need it.
- One primary action per screen is still white. An accent is never a button fill.

**Do not add a new colour token.** If a feature seems to need one, it does not. Use a role
above, or one of the five `chart-*` ramp colours for a chart series. If you are certain,
that is a change to this file and needs Abhishek.

### The one exception: materials in the 3D home

`--mat-*` in `globals.css` are the colours of the model a person looks at, not of the
interface around it. An architect's render is coloured while the software holding it stays
grey, and that split is what keeps the app looking like a tool rather than a toy.

They are the **only** coloured tokens in the system, they are for Three.js materials only,
and they are the same in light and dark, because an oak floor is oak in both. **Never use a
`--mat-*` token in a component**, and never add another one without Abhishek. Section 10 has
the rest.

---

## 3. Radius, shadow, spacing

| Thing | Class | Value |
|---|---|---|
| Buttons, chips, nav rows, icon buttons, toolbars | `rounded-full` | pill |
| Inputs and small controls | `rounded-lg` | 16px |
| Cards and panels | `rounded-2xl` | 24px |
| The floating composer, large overlays | `rounded-3xl` | 32px |
| A raised card | `shadow-raised` | — |
| A menu, popover or dialog | `shadow-overlay` | — |
| Something floating over content | `shadow-float` | — |

Shell sizes are tokens, so screens line up: `w-sidebar`, `w-sidebar-collapsed`, `h-topbar`,
`size-control` (the 40px icon button), `max-w-content`.

Page content is always:

```tsx
<div className="mx-auto w-full max-w-content px-6 pt-2 pb-10">…</div>
```

---

## 4. Type

- **DM Sans** for everything (`font-sans`). It is the closest open face to Flow's Google Sans.
- **Geist Mono** (`font-mono`) for code, paths, commands and raw values.
- Headings are `font-medium tracking-tight`, set automatically on `h1`–`h3`. **Never bold a
  heading.** Flow's headings are medium weight, not bold.

| Role | Class |
|---|---|
| Display | `text-3xl` |
| Heading | `text-xl` |
| Body | `text-base` |
| Secondary | `text-sm text-muted-foreground` |
| Meta, captions | `text-xs text-muted-foreground` |

---

## 5. Components

All 63 shadcn components are installed in `apps/web/src/components/ui/`. Among them:
accordion, alert, alert-dialog, avatar, badge, breadcrumb, button, calendar, card, carousel,
chart, checkbox, command, context-menu, dialog, drawer, dropdown-menu, empty, field, hover-card,
input, input-otp, kbd, menubar, navigation-menu, pagination, popover, progress, radio-group,
resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, spinner, switch,
table, tabs, textarea, toast, toggle, tooltip.

- **Add one:** `npx shadcn@latest add <name>` inside `apps/web`. Tell the team.
- **This build uses Base UI, not Radix.** A button that wraps a link is

  ```tsx
  <Button render={<Link href="/upload" />} nativeButton={false}>Upload a plan</Button>
  ```

  **never** `asChild`. `nativeButton={false}` is required whenever the rendered element is
  not a real `<button>`: without it Base UI warns and the element loses native button
  semantics, which breaks forms and screen readers.
- **Use the shared parts of this project** in `src/components/`:

  | Need | Part |
  |---|---|
  | A dropdown | `Choice`, or `SearchChoice` for a long list (`choice.tsx`). Never a native `<select>` |
  | A short message after an action | `notify.success`, `.error`, `.warning`, `.info` (`notify.tsx`) |
  | The star of a required field | `className={REQUIRED}` on the label (`required.ts`) |
  | The header of a page | `IconHeading` (`icon-heading.tsx`), with the filters of `header-filters.tsx` |

- **Changing a file in `ui/` is a shared change.** Ask before you do it. Restyle with
  `className` at the call site instead.
- **The shell** (`src/components/shell/`) is `AppShell`, `SidebarNav`, `TopBar`, `GoalComposer`.
  It is applied once in `src/app/layout.tsx`. **A screen never renders its own header, sidebar or
  page frame.** A screen renders its content only.

---

## 6. Where a feature's UI goes

```
src/features/<ID>/          your screens and the parts only you use
src/app/<route>/page.tsx    a thin route that imports the screen
src/api.ts                  every call to the API, for every feature
```

This keeps two pairs off the same file. It is also the rule in `CLAUDE.md`.

---

## 7. Required states

Every screen that loads or sends data shows all three. The working example is
`src/app/health/page.tsx`.

| State | What to show |
|---|---|
| Loading | `Skeleton` for content, `Spinner` for an action. Never a blank screen |
| Empty | The `Empty` component. Say what the thing is and give the action that creates one |
| Error | `Alert variant="destructive"` with what failed and what to do about it |
| Success | The content, or a `toast` for a background action |

Mark sample or fake data in the product, visibly. `CLAUDE.md` rule 8.

---

## 8. Accessibility

- Every icon-only button has `aria-label`.
- Every input has a `<Label htmlFor>`.
- Never remove a focus ring. `focus-visible:ring-2 focus-visible:ring-ring`.
- Do not use colour alone to carry meaning. Pair it with a word or an icon.
- Interactive text stays at `text-sm` or larger.

---

## 9. Motion

Motion in Flow is quick and it settles. Nothing bounces, nothing drifts, nothing loops
except a loading indicator. Movement tells a person what just happened and where a thing
came from. If it does neither, do not animate it.

### Never invent a number

Use the tokens. They are in `globals.css`.

| Token | Value | Use it for |
|---|---|---|
| `--duration-instant` | 90ms | The press of a button |
| `--duration-fast` | 140ms | Hover, colour, small state changes |
| `--duration-base` | 220ms | Fades, dropdowns, tabs, toasts |
| `--duration-slow` | 320ms | Content entering, a panel opening |
| `--duration-slower` | 480ms | A full screen or sheet, and nothing smaller |
| `--ease-standard` | — | Almost everything |
| `--ease-emphasized` | — | Something entering or growing |
| `--ease-exit` | — | Something leaving |

Anything slower than `--duration-slower` feels broken. Anything under 90ms is not seen.

### Animate transform and opacity. Nothing else.

`transform` and `opacity` run on the compositor. `width`, `height`, `top`, `left`, `margin`
and `padding` force the browser to lay the page out again on every frame, which drops frames
on the mid-range phone a judge will hold.

```tsx
// Wrong: janky, and it moves the rest of the page.
className="transition-all hover:h-64 hover:mt-2"

// Right.
className="interactive"                       // the hover lift, already tokenised
className="animate-[var(--animate-rise)]"     // the standard entrance
```

Never use `transition-all`. Name the properties.

### What is already built

| Thing | How |
|---|---|
| Hover lift and press on a card or tile | `className="interactive"` |
| Content entering | `animate-[var(--animate-rise)]` |
| A fade | `animate-[var(--animate-fade-in)]` |
| Something appearing in place | `animate-[var(--animate-pop)]` |
| A list entering one after another | `.stagger` on the list, `--stagger-index` on each child |
| A loading sweep | `className="shimmer"` |
| Dialogs, popovers, dropdowns, sheets | Already animated by the component. Do not add more |

### The rules

1. **Use a duration token and an ease token.** Never a raw `duration-300` or a bare
   `ease-in-out`, and never an arbitrary `duration-[270ms]`.
2. **Transform and opacity only.** Never animate a layout property. Never `transition-all`.
3. **A stagger is six items at most**, 45ms apart. Beyond that the last item arrives late
   and the screen feels slow.
4. **Nothing loops** except a loading indicator. No floating cards, no pulsing buttons, no
   attention-seeking idle motion.
5. **Nothing animates on every render.** An entrance plays once, when the thing appears.
6. **Never animate a thing a person is reading or typing into.** No moving text, no
   shifting inputs.
7. **Never move the page on hover.** The lift in `.interactive` is 2px and it does not
   reflow anything around it.
8. **Respect `prefers-reduced-motion`.** `globals.css` turns all of it off for anyone who
   asks their system for less motion. **Never override that block**, and never add an
   animation that still moves when it is on. This is a health matter: motion causes nausea
   and migraine for real people.
9. **A loading state appears instantly.** Never fade a spinner in; a person is already
   waiting.
10. **Motion is never the only signal.** If something changed, say so in words as well.

### Smoothness, which is not the same as animation

- Reserve the space before content arrives. Use `Skeleton` at the size of the real thing,
  so nothing jumps when it loads.
- A list that reorders needs a stable `key`, or React rebuilds rows and the animation
  restarts.
- Give an image or a viewport a fixed aspect ratio, so the page does not jump.
- Keep an interactive element at least 40px (`size-control`) so a thumb hits it first time.
- `scroll-behavior: smooth` only where a person asked to move; never hijack a scroll.

## 10. 3D scenes

The home is drawn with Three.js through React Three Fiber, in
`src/features/plan-to-home/parts/three/`. A canvas cannot take a Tailwind
class, so these rules say how it still obeys the rest of this file.

1. **Read the tokens; never type a colour into a material.** `use-tokens.ts`
   reads the same custom properties off the document and hands them to
   Three.js, so the scene follows the theme and changes when a token changes.
   Call `useTokens()`. Do not write a hex into a material.
2. **Convert a colour by painting it, not by reading `fillStyle`.** A browser
   serialises a modern colour as `lab(...)` or `oklch(...)`, and Three.js
   parses neither. `toHex` paints one pixel and reads it back. If you skip
   this, the scene silently falls back and looks the same in both themes.
3. **A light is white. Only a material carries a token.** A lamp is physical.
   Colour a light with `--foreground` and it inverts with the theme, so every
   lamp turns near black in light mode and the scene goes dark.
4. **Load a scene with `next/dynamic` and `ssr: false`.** Three.js is about
   240 KB gzipped, far larger than everything else on the page put together.
   It must stay off the screens that do not draw a home.
5. **`frameloop="demand"`.** The canvas draws on interaction, not sixty times
   a second, which keeps a phone cool. Ask for a frame with `invalidate()`
   after a state change, because React state is not a pointer event.
6. **Give the canvas a parent with a definite size**, and pass
   `resize={{ scroll: false, debounce: { scroll: 0, resize: 0 } }}`. The
   default debounce can swallow the first measurement, and the panel then
   stays blank until something resizes the window.
7. **The three states still apply.** Use `CanvasFrame`: it checks WebGL is
   there, shows a `Skeleton` at the scene's size while it loads, and catches a
   lost context so a driver fault cannot take the whole screen down.
8. **Reduced motion reaches the scene too.** `usePrefersReducedMotion()` turns
   off camera damping and makes a move between rooms a cut, not a glide.

## 11. Before you say a screen is done

Run through this. All of it.

- [ ] No hex, `rgb()`, `oklch()` or Tailwind palette class anywhere in the diff
- [ ] No arbitrary radius or shadow (`rounded-[…]`, `shadow-[…]`)
- [ ] Controls are pills, cards are `rounded-2xl`
- [ ] Exactly one primary button on the screen
- [ ] Every accent colour stands for a category, and the word is next to it
- [ ] Looked at it in **dark**, then checked light does not break
- [ ] Loading, empty and error states all exist
- [ ] Every clickable thing shows the pointer cursor, and a disabled one does not
- [ ] Looked at it at **375px** and on a laptop: no sideways scroll, nothing cut off or hidden
- [ ] Every icon button has `aria-label`, every input has a label
- [ ] Reused a component from `ui/` rather than building one
- [ ] Every duration and ease is a token. No `transition-all`, no animated layout property
- [ ] Checked it with reduced motion on, and nothing moves
- [ ] A 3D scene reads its colours from `useTokens()` and loads with `ssr: false`
- [ ] `npm run check` passes and `npm run build` passes
- [ ] Opened it in a browser and actually looked at it, and tried the main action once.
      One pass is enough: `CLAUDE.md` rule 9 says not to test every state unless asked

**You may not claim a screen is finished on a passing typecheck.** The Tailwind loader can be
missing and the build still passes while the page renders with no styles at all. Look at it.

---

## 12. If a rule blocks you

Do not quietly break it. Say so, build the nearest thing that follows the rules, and raise it:
the tokens and this file belong to Abhishek, who owns the stack in `kb/05-tech-stack.md`.

---

## 13. For agents

This file is linked from `CLAUDE.md` and from `apps/web/AGENTS.md`. Read it **before** writing
any component, page or style. It outranks your defaults and your training habits: shadcn's own
docs, Tailwind palette classes and generic "modern dashboard" styling are all wrong here.

An identical copy lives in both repos:

- `DESIGN.md` at the root repo root (next to `CLAUDE.md`)
- `DESIGN.md` at the code repo root (next to `apps/`)

They must stay identical. `node tools/check-design-sync.mjs` in the root repo compares them and
fails if they differ. Edit the root repo copy, then copy it across.

---

## 14. Pointer and clickable things

- `globals.css` already gives the pointer to `button`, `select`, `summary`, checkboxes,
  radios, switches and tabs. A link has it by nature. Do not undo this.
- A `div`, `li`, `tr`, SVG shape or card with an `onClick` does not get it. **Use a
  `<button>` or a link.** If you cannot, add `cursor-pointer`, a `role`, `tabIndex={0}` and
  a key handler.
- The whole of a clickable card is clickable, and it answers the pointer: `interactive`.
- A disabled control keeps the arrow. A thing that does nothing never shows the pointer.

---

## 15. Every screen size

**These are strict. They apply to every screen, component and dialog that you add or change.**

1. **Write for the phone first.** The classes with no prefix are the phone layout. Add `sm:`,
   `md:`, `lg:` and `xl:` to use more room.
2. **It works from 360px wide to a large monitor.** Check at 375px and at a laptop width.
3. **The page never scrolls sideways.** A wide table or plan scrolls inside its own box.
4. **No fixed width or height that a phone cannot hold.** Use `w-full` with `max-w-*`.
5. **A grid starts with one column.** A row of controls has `flex-wrap`, or stacks.
6. **Nothing is lost on a small screen.** You can move a thing into a menu, a `Sheet` or a
   `Drawer`. You cannot only hide it.
7. **Below `md` there is no side menu.** The app bar at the bottom replaces it (section 16).
8. **A touch target is 40px at least** (`size-control`, `h-10`).
9. **No action depends on hover.** A phone has none.
10. **Long text wraps or truncates.** A flex child that holds text has `min-w-0`.

---

## 16. One frame for every view

**Strict. The Home view is the reference layout. Every view (Home, Architect and any new
role) uses it. A view that draws its own frame is wrong.**

1. **One `TopBar`, one `SidebarNav`, one `AppShell`.** Never make a second bar, menu or frame
   for a view. A view changes only the list of links in `SidebarNav`.
2. **The top bar holds three things:** the brand, the theme switch and the account menu. **No page name, no breadcrumb path, no page action, no extra icon.**
3. **The page name is the `h1` of the page**, and appears only there.
4. **The main action of a page sits in the page header**, right of the `h1`.
5. **Account things** (settings, help, look, sign in or out) are in the account menu. The
   theme switch also sits in the top bar, beside the account menu.
6. **The side menu** collapses on a wide screen. **Below `md` the app bar at the bottom replaces
   it** (`app-bar.tsx`): five places at most. When a role has more pages, the last place is
   "More" and opens a sheet with the rest. The labels of the tabs are `text-xs`, the one
   exception to section 8. A screen never draws a bottom menu of its own.
7. **One exception:** a full window tool, such as `/architect/check`, hides the frame and
   shows its own back button.
