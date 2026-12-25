# Workspace setup

- **Goal:** one root repo for knowledge and task tracking, and a separate code repo that each person clones with `npm run setup`.
- **Owner:** hardikd-zignuts
- **Status:** Doing
- **Updated:** 2026-12-25

## Where the code is
No product code yet. The setup tool is `tools/setup.mjs` in the root repo. The code repo has no commit.

## Next steps
1. Push the root repo, so that the team gets the setup.
2. A second person runs `npm run setup` on their machine.
3. Make the first commit in the code repo on `main`, with `/hk-stack`.

## How to run or check it
`npm run setup`. The code repo appears in `core/`, and `git status` in the root does not show it.

## Files
| File | What it holds |
|---|---|
| `context-and-decisions.md` | Findings, decisions, change log |
| `open-questions.md` | Questions and answers |
