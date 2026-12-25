# Set up the hourly root repo sync

Open Claude Code **in the root repo folder** (the one with `kb/` and `README.md`,
not `core/`). Paste everything in the box below.

---

```
Create a scheduled task with the app's scheduler (mcp__scheduled-tasks__create_scheduled_task,
stored in ~/.claude/scheduled-tasks/ on this machine - NOT a cloud task).

taskId: root-repo-sync-check
title: Hourly root-repo sync check (hackathon)
description: Hourly on 25-26 Dec: commit, pull and push any unpushed Team Top Table root-repo work.
cronExpression: 13 * 25,26 12 *

Use the text below, exactly as it is, as the task's prompt. Do not add my folder path
to it - it finds the repo by itself, on purpose, so the same task works for everyone.

<<<TASK PROMPT START>>>
Hourly root-repo sync check for the Team Top Table hackathon (25-26 December only).

This task has no path written into it. Work out the repo at run time, and stop if it is not the right one.

STEP A - find the repo and check it is the root repo.
Run these from the folder this run starts in:
  ROOT=$(git rev-parse --show-toplevel)
  git -C "$ROOT" remote get-url origin
The root repo is the knowledge-base repo on GitHub (kb/, README.md, .claude/, tools/). Its origin URL ends in "team-top-table-hackathon" on github.com.
Stop and do nothing at all if any of these is true:
  - there is no git repo here
  - the origin URL is not that GitHub repo (an AWS CodeCommit URL means you are in the CODE repo - never commit or push there from this task)
  - the folder has no kb/ directory
Say in one line which check failed, and stop.

STEP B - look for work that is not shared.
  git -C "$ROOT" status --porcelain
  git -C "$ROOT" log origin/main..main --oneline
If both are empty: reply with one short line ("Root repo is in sync, nothing to push") and stop. Do nothing else.

STEP C - commit, pull, push. No need to ask.
The person gave standing permission for the ROOT repo on 2026-12-25, and CLAUDE.md "Share the work" says the root repo commits, pulls and pushes by itself. This permission covers the root repo only, never the code repo in core/.
  1. Make sure you are on main. If you are on another branch, stop and say so.
  2. Read what changed before you commit it.
  3. Commit, then: git pull --no-rebase, then: git push. In that order, never push before pulling.
  4. Write a commit message that says what actually changed. Never "auto sync", "update files" or similar.

Do NOT commit, and say so instead, if a change:
  - holds a key, token, password or any secret
  - is a file listed in .gitignore (never use git add -f)
  - comes from core/ (the code repo is ignored here and stays that way)
  - looks like a mistake or like half-finished work
Leave those in place and report them.

On a merge conflict: stop, say which files, and change nothing else. Never use --ours, --theirs or --force.

Afterwards, say in one or two lines what you committed and pushed.
Keep the whole reply to a few lines.
<<<TASK PROMPT END>>>

After creating it, tell me the task's file path, its next run time, and which
permission mode it was saved in.
```

---

## What to check afterwards

- The task shows under **Scheduled** in the sidebar.
- **Permission mode.** If Claude says it saved the task in **Auto** mode, open the task
  with Edit and change it unless you want its runs using tools without asking first.
- Press **Run now** once to see it work.

## Things to know

- **It only runs while the Claude desktop app is open** and the computer is awake and
  online. If the app is shut when a run is due, it runs at next launch.
- **It pushes without asking** - in the root repo only. That is rule 7 in `CLAUDE.md`.
  In the code repo nothing is automatic; Claude still asks you there.
- **It stops by itself after 26 December.** The schedule names only those two days.
- **Your folder path is not in the task.** It reads `git rev-parse --show-toplevel` at
  run time and refuses to act unless the origin is the GitHub root repo. So starting it
  in the wrong folder makes it stop, not do damage.
