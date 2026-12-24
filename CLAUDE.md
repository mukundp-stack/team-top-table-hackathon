# Team Top Table: hackathon project

We build a working demo in a hackathon. Nine people share this repo, and each person uses Claude Code.

## Read this first
- Scope and demo story: @kb/01-scope.md
- Requirements and feature list: @kb/03-frd.md
- API contract: @kb/04-api-contract.md
- Tech stack: @kb/05-tech-stack.md

Read these when you need them:
- `kb/features/<ID>.md`: the card of one feature. Always read it before you change that feature.
- `kb/walkthrough/<ID>.md`: how a finished feature works.
- `kb/tests/<ID>.md`: the test cases and the bugs of that feature.
- `kb/UPDATE-FORMAT.md`: the format of the two files above. Always read it before you write them.
- `kb/06-log.md`: decisions and assumptions.
- `kb/08-integrations.md`: outside services, their cost and their limits. Read it before you add a new service.
- `kb/flows.md`: flow diagrams, if the file exists.

**This repo is public.** The requirement text, the BRD, the analysis and the pitch exist only on Mukund's machine (see `.gitignore`). If a command names a file that is not here, continue without it. Never add an ignored file with `git add -f`.

## Finished work
The walkthrough in `README.md` is the single source of truth for finished work. GitHub builds it after each push from `kb/walkthrough/` and `kb/tests/`. Do not edit that part of the README. Each pair changes only the files of its own feature. The testers write `kb/tests/<ID>.md`.

When the state of a feature changes, update its file in the format of `kb/UPDATE-FORMAT.md`, also if the person did not use a command. Then run `node tools/build-readme.mjs --check` and correct what it lists.

## Share the work
Other people see a file only after it is on `main`.
1. **Before you start:** `git switch main`, then `git pull --no-rebase`. If there are changes that are not committed, stop and ask.
2. **Files in `kb/`:** show the changed files. After the person says yes, commit them on `main`, pull with `--no-rebase`, and push.
3. **Code:** work on the branch of the feature. Merge into `main` in small pieces, only when the app starts and the check passes. Then push.
4. **The push is refused:** pull with `--no-rebase` and push again. GitHub also changes the README, so this is normal.
5. **Conflict:** keep the work of both pairs. Do not use `--ours` or `--theirs`. If you are not sure, ask the person to call the other pair.

## Rules
The workflow has steps, not fixed times. If the plan changes, help the person to adapt it. `/hk-next` suggests the next step.

1. Build only what the feature card asks for. If the card is not clear, ask the person. Do not guess.
2. The demo path comes first. A simple solution that works is better than a complete one that does not.
3. Follow the API contract exactly. If it must change, stop and tell the person to ask Abhishek.
4. Do not edit files `kb/00` to `kb/11` during a feature. Edit only `kb/walkthrough/<ID>.md` for your own feature, and `kb/tests/<ID>.md` for a feature that you test or fix. The `/hk-` commands of Mukund and Abhishek can change them.
5. Never write a key, a token or a password in the code or in `kb`. Use `.env`, and add the name only to `.env.example`.
6. Do not push to `main` with force. Do not delete the work of another person.
7. Before you say that something works, run it. Say what you did not check.
8. Put a clear label on sample data in the product.
9. Write simple English: short sentences, active voice.
