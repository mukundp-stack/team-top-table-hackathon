# Context and decisions

## Context
- All data is sample data in memory. A reload brings back the starting list. No API call.
- "Check the plan" opens the existing `/check` screen. That screen keeps the default menu and does not change the state of the row.
- There is no sign-in. The person in the sidebar is a sample.

## Decisions
| # | Date | Decision | Why | Who |
|---|---|---|---|---|
| 1 | 2026-12-25 | Build Plans to check, Add a plan and Projects. Leave out project detail and Settings | Main flow first | Hardik |
| 2 | 2026-12-25 | Menu per role: the address `/architect` selects the Architect menu | Other screens stay as they are | Hardik |

## Tried and dropped
_Nothing yet._

## Change log
- 2026-12-25, hardikd-zignuts: added a "View as" switcher to the top bar, because there is no sign-in yet.
- 2026-12-25, hardikd-zignuts: built the three screens. Check and build pass.
