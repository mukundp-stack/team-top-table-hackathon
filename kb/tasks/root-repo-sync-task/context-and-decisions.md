# Context and decisions

## Change log
| Date | What happened |
|---|---|
| 2026-12-25 | Task created, tested with Run now, then made path-independent. |
| 2026-12-25 | Set up on a second machine. Not run there yet. Found that the permission mode is not always saved. |

## Decisions

**2026-12-25 - A scheduled task, not a hook.**
First tried a `UserPromptSubmit` hook that would nag every 30 minutes. Dropped it:
it fires on the prompt you just typed, so it interrupts at the worst moment, and
`additionalContext` only *suggests* to the model rather than reliably doing anything.
A `Stop` hook was the better hook shape, but the app's scheduler does the job without
touching the repo's settings.

**2026-12-25 - Not a session cron job.**
`CronCreate` works but is session-only: held in memory, gone when Claude Code closes,
with no warning. Over two hackathon days with restarts that is unreliable. The app's
scheduled tasks are files on disk and survive restarts.

**2026-12-25 - Not a cloud scheduled task.**
Cloud tasks are durable but run on Anthropic's machines with no access to anyone's
working tree, so they cannot see uncommitted files. That is the whole point of the
check, so cloud was out.

**2026-12-25 - Root repo pushes without asking; code repo does not.**
Hardik gave standing permission for the root repo. `CLAUDE.md` rule 7 and
"Share the work" were changed to match. The code repo still needs a yes every time,
because a bad push there costs a branch and a merge, not a doc edit.

**2026-12-25 - No absolute path in the task.**
The first version had `/home/<user>/...` written into it, so it only worked on one
machine. Now it runs `git rev-parse --show-toplevel` and checks the `origin` URL is
the GitHub root repo. Wrong folder means it stops instead of acting - which also
keeps it away from the CodeCommit code repo in `core/`.

## Findings

- The task is stored at `~/.claude/scheduled-tasks/root-repo-sync-check/SKILL.md` on
  each person's own machine. It is not in this repo and does not travel with a pull.
- A task is saved in the permission mode of the session that created it. Created from
  an Auto-mode session, its runs are Auto too. Change it with Edit on the task's page.
- The mode is not always saved. On the second machine the session was in Auto, but the
  scheduler said it did not save the mode. Those runs start in the person's default mode
  and can pause to ask. Set the mode with Edit, or press Run now once and allow the tools.
- Runs happen only while the Claude desktop app is open and the computer is awake.
- A test run on 2026-12-25 behaved correctly: it listed the changed files and committed
  nothing while the prompt still said to ask.
