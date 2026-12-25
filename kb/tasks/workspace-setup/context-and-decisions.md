# Context and decisions

## Context
- The setup offers SSH, HTTPS Git credentials, or an AWS access key or token with the AWS CLI.
- SSH needs an RSA key, uploaded to IAM, and the SSH key ID that starts with `APKA`.
- On the first SSH connection, answer `yes` only if the fingerprint is the one that the setup shows.

## Decisions
| # | Date | Decision | Why | Who |
|---|---|---|---|---|
| 1 | 2026-12-25 | Product code is in CodeCommit, in `core/`. The root repo ignores it | The root repo is public and is for shared knowledge | hardikd-zignuts |
| 2 | 2026-12-25 | Task notes and a code map in `kb/`, updated by Claude | A new session can continue the work | hardikd-zignuts |

## Tried and dropped
- SSH without a key ID: CodeCommit needs the key ID as the user name.

## Change log
- 2026-12-25, hardikd-zignuts: added `npm run setup`, the two-repo rules, task notes and the code map.
- 2026-12-25, hardikd-zignuts: first commit in the code repo, the monorepo scaffold. Notes in `kb/tasks/monorepo-scaffold/`.
