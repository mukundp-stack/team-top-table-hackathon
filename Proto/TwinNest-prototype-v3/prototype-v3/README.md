# TwinNest prototype, version 3

A copy of version 2, with a panel for each user. The plan is `kb/13-panel-plan.md`. Versions 1 and 2 are in `../prototype/` and `../prototype-v2/`, and they did not change. It is a visual reference, not the product code.

**What is new**
- After sign-in, each role has its own panel: a side menu with its modules, and its own first page. Owner: Overview. Executive and agent: Today. Architect: Plans to check. Buyer and individual: My homes. TwinNest admin: Requests.
- A person cannot open a module of a different role. The server also refuses the action.
- A project has tabs: summary, units, plans, people and access, links and visits, leads, bookings.
- Leads are a table with a search and a status filter. One lead opens at the side.
- A home has its own modules: walk, outside, conditions, interior, images and clips, plan and sizes.
- The buyer has My homes, Compare and My bookings.
- The website has more parts: a page for buyers, a page for builders, a comparison with a brochure, and real screens of the product.
- The look follows the design system of the front end (`DESIGN.md` in the team repo). It is dark at the start, and the user can change it to light.
- The guide starts only from "Help". The thin bar at the top changes the sample person. It is not a part of the product.

**What is only shown, not real:** there are no passwords, no emails and no payment. The user selects a sample person. A browser cannot stop a screenshot, so the 3D view has a watermark with the referral code.

**Online page:** https://claude.ai/artifact/RfgadWdGuiACdSTjVBqZiU.

**Run the full version on this computer** (Node 18 or newer, nothing to install):

```bash
node server.mjs
```

Run it in this folder, then open http://localhost:8123. The home, the units and the bookings are saved in `data/`.

To open it on a phone in the same Wi-Fi, add `--lan`. The terminal then shows the address for the phone.

To read a real plan, put `ANTHROPIC_API_KEY` in a `.env` file in this folder. Without a key, the user draws the plan on top of the image, or opens the sample home.

## What works where

| Part | Online page | `node server.mjs` |
|---|---|---|
| Walk, building, sunlight, airflow, Vastu, furniture, colours, clips, comparison, 3 languages, guide | Yes | Yes |
| Plan reading with AI | Yes, Claude asks for permission first | Only with a key |
| Live weather, exchange rates, address search and map | No. The page tells the user | Yes |
| Surrounding area | London, Sydney, Barcelona, Toronto | Any address |
| Share links and bookings between two devices | No. They work only in one browser | Yes, if the other device can reach the computer |

## Sample teams
The page "Who are you?" shows two sample teams. Select a person to see the screens of that role.

## Files

| File | What it does |
|---|---|
| `index.html`, `style.css`, `pages.css` | Start page and screens |
| `shell.js`, `shell.css` | Side menu, top bar, access to modules, and the look of all panels |
| `panels.js` | First page of each role, my agents, results, payment, buyer pages, website pages |
| `app.js` | Plan, correction, 3D panels |
| `ride.js`, `ride.css` | First page, with the scroll scene |
| `org.js`, `org.css`, `team.js`, `team-seeds.js` | Sign-up, roles, projects, access, leads, activity, comparison, and their rules and sample data |
| `pages.js` | Unit, summary, booking record, home record, settings |
| `media.js`, `clip.js` | Images, clips, export and share |
| `view3d.js` | 3D view (three.js) |
| `home.js`, `core.js` | Sample home, plan geometry, fit check, rules for bookings and units |
| `env.js`, `tiles.js`, `map.js` | Sun, airflow, Vastu, weather, map data |
| `i18n.js`, `lang.js` | English, Spanish and Arabic, currencies, units |
| `tour.js` | Guide for the buyer, the builder and the person with a link |
| `homes.js`, `homes.css` | My homes: the list of an individual |
| `phone.css` | Rules for phone screens, for all pages. It loads last |
| `store.js`, `server.mjs` | Saved data in the browser or on the server |
| `prompt.js` | Instructions for the AI that reads the plan |

## Tests

```bash
npm test
```

This runs the rule tests. The screen tests need Chrome. Run them one part at a time, for example `node tests/e2e.mjs plan`. The parts are `plan`, `view`, `living`, `extra`, `clips`, `share`, `users`, `phone`, `es` and `ar`.

`node tests/v3.mjs desk a` checks the path of the team, and `node tests/v3.mjs desk b` the path of the buyer. Use `phone` in place of `desk` for a phone screen.

## Not tested
A real plan with an AI key, a real phone, WhatsApp, and iPhone photos (HEIC). No native speaker checked the Spanish and Arabic text.
