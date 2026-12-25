# Task notes

The memory of work that has no feature card: setup, research, integrations, bugs across features, demo preparation. A new session or a teammate reads the folder and continues the work.

A feature (`F1`, `F2`) keeps its notes in `kb/features/`, `kb/walkthrough/` and `kb/tests/`. Do not make a second copy here.

## One folder for each task

```
kb/tasks/<short-name>/
  README.md                  goal, owner, status, where the code is, next steps
  context-and-decisions.md   what we found, what we decided and why, change log
  open-questions.md          questions that are not answered, and the answers
  scripts/                   only if the task needs a script
  notes/                     only if the task needs more documents
```

- The folder name is lowercase with hyphens, for example `login-bug`.
- Start with a copy of the three files in `_TEMPLATE/`.
- Before you make a folder, look for one on the same topic: `ls kb/tasks` and `grep -ril "<keyword>" kb/tasks`.
- One pair owns a folder. Then two pairs do not change the same file.
- **This repo is public.** No key, password, token, client data, private document, server log or product code. For code, write the file path and the commit hash.
