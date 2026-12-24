---
description: Any time. Update the tracking sheet from the walkthrough files in this repo (Mukund)
argument-hint: "[auto, to update without a question]"
---
Mode: $ARGUMENTS

- **Source of truth:** `kb/walkthrough/`, `kb/tests/`, the cards in `kb/features/` and the git history
- **To update:** tracking sheet, https://docs.google.com/spreadsheets/d/1r7teqCUeDLoa0mK6OsdK5qge9fMp5LzsA0YrK16Qrfc/edit

1. Get the latest `main` (see "Share the work" in `CLAUDE.md`). Run `node tools/build-readme.mjs --check` to see the entries to correct. The format is in `kb/UPDATE-FORMAT.md`.
2. Read the tabs "Features", "Bugs" and "Steps" of the sheet. If there is no Google Sheets connector, print the rows for me to paste.
3. Show me a short list of the changes. Also tell me about a feature without a tester or a proof, two entries that conflict, and a Must feature with no commit for a long time.
4. Wait for my "go". If the mode is "auto", do not wait, but change only the tabs "Features" and "Bugs".
5. Update only the cells that changed:
   - Find the row by its ID. In the sheet, write a bug ID with its feature: "F1 BUG1".
   - Feature status: "Not started" for a card with no walkthrough and no commit, "Building", "Ready to test", "Fixing" when a "Stops demo" or "Visible" bug is not closed, and "Done" when the state is "Tested".
   - Copy "Front end", "Back end", "Joined" and "Blocked by". In "Tested" and "Walkthrough", write Yes or No.
   - Bug status: "Fixed" in the repo is "Ready to test" in the sheet.
   - In "Steps", set "Done" to Yes only if I confirm it.
   - Leave the example rows, the formulas and the "Dashboard" tab as they are. Never delete a row.
6. Read the sheet again and tell me the result in 3 lines: what is done, what is at risk, who needs help.

To repeat it each hour while Claude Code is open: `/loop 1h /hk-track auto`.
