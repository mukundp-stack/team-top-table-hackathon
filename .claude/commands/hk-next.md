---
description: Any time. Suggest the next step for the situation now
argument-hint: "[what happened, in your own words]"
---
Situation: $ARGUMENTS (if this is empty, find it from the files).

The workflow has steps, not times: 1 Understand, 2 Scope, 3 BRD and cards, 4 Split and API, 5 Build and test, 6 Freeze and rehearse. The steps can overlap, repeat or change.

1. Get the latest `main`. Read `kb/00-requirement.md`, `kb/01-scope.md`, `kb/06-log.md`, the list of cards and walkthrough files, and the recent git history.
2. Say in two lines where we are now. Give the proof: a file or a commit. If you don't know, ask me **one** question.
3. Suggest the next step, with the reason and the command to run. Say what other people can do at the same time.
4. If something changed, list only the files that must change, in this order: scope, cards, API contract. Do not start the full workflow again.
5. If I want to do the steps in a different order, help me to do that. Tell me the risk in one line.
6. If the demo is at risk, say what to make simpler or remove.

Change no files until I agree. After I agree, write each decision in `kb/06-log.md`. If the scope is already locked, a change also goes into these files: `kb/01-scope.md` (with a row in "Scope changes"), `kb/03-frd.md`, the cards that it affects with their owners, and the API contract. A new feature needs a card. An answer from management also goes into `kb/00-requirement.md`. At the end, print the rows of the tracking sheet that change. Print also one message for the team chat: what changed, which pairs it affects, and "pull `main` and read the card again". Keep the answer under 15 lines.

When the files are written, share them as described in `CLAUDE.md`, "Share the work".
