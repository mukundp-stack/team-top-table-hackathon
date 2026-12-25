# Root repo sync task (hourly, hackathon days)

- **Goal:** Every person's root-repo work reaches `main` by itself, about once an hour, so the nine of us stay in sync without remembering to push.
- **Owner:** hardikd-zignuts
- **Status:** Doing
- **Updated:** 2026-12-25

## What it is
A Claude Code **scheduled task**. It lives on each person's own machine, in
`~/.claude/scheduled-tasks/root-repo-sync-check/SKILL.md`, and runs while the Claude
desktop app is open and the computer is awake. It is not a cron job on a server, and
it is not in this repo. Each person sets it up once.

It covers the **root repo only**. The code repo in `core/` is never touched by it.

## Set it up (each person, once)
Open Claude Code in the **root repo folder** and paste the prompt in
`setup-prompt.md` of this folder.

Then check two things:
1. The task appears under **Scheduled** in the sidebar.
2. Its permission mode. If it says **Auto**, open it with Edit and change it, unless
   you want its runs to use tools without asking.

## How to check it works
Ask Claude to run the task now, or press **Run now** on the task's page. Expect either:
- "Root repo is in sync, nothing to push", or
- a line or two naming what it committed and pushed.

Then run `git log origin/main..main --oneline` - it should be empty.

## Next steps
- Each of the nine sets it up on their own machine.
- Delete or pause the task after 26 December. It stops firing by itself (the schedule
  names only 25 and 26 December), so this is tidying, not required.

## Files
| File | What it holds |
|---|---|
| `setup-prompt.md` | The prompt to paste, and the task prompt itself |
| `context-and-decisions.md` | Findings, decisions, change log |
| `open-questions.md` | Questions and answers |
