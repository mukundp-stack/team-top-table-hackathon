# Team Top Table: hackathon project

We build a working demo in a hackathon. Nine people share this repo, and each person uses Claude Code.

## Two repos
| Repo | Folder | Holds | Host |
|---|---|---|---|
| **Root repo** | this folder | Knowledge base and task tracking: `kb/`, `README.md`, `.claude/commands/`, `tools/` | GitHub, **public** |
| **Code repo** | `core/hackathon-2026-team-top-table/` | All product code | AWS CodeCommit |

- `npm run setup` clones the code repo into `core/`. If the folder is missing, ask the person to run it in their own terminal. It asks questions, so do not run it for them.
- Open Claude Code in the root folder. Then you have the rules, the `/hk-` commands and the code together.
- Write product code only in the code repo. Never put app code in the root repo.
- The root repo ignores `core/`. Never add a file from it here, and never copy code or a secret from it into `kb/`.
- In the `/hk-` commands and in `kb/`, the words "app", "code", "feature branch" and "merge the code" mean the code repo. This is also true when a command says "in this repo" about the app.
- `kb/`, cards, walkthrough files and test files are always in the root repo.
- Run git for the code repo with `git -C core/hackathon-2026-team-top-table ...`. Check which repo you are in before you commit.

## Prototype folder: read only
`Proto/` in the root folder holds the UI prototype. It is for reading and UI reference only.

- **Never change it.** Do not edit, add, move, rename, delete or format a file in `Proto/`. Do not write code there, and do not run a command that writes into it.
- **You can read it and copy from it.** Take the layout, the text, the styles or the code that you need. Write the result in the code repo, never in `Proto/`.
- **Adapt what you copy.** The prototype does not replace the rules. Copied code follows @DESIGN.md, @SECURITY.md and the code rules below. For example, replace raw colours with tokens and use the shadcn components.
- A fix or a new idea goes into the app, not into the prototype.

## Code rules
The stack and the commands are in `kb/05-tech-stack.md`. These rules apply in the code repo.

- **API:** one file for each feature in `apps/api/app/routers/`. Include its router in `apps/api/app/main.py`. `health.py` is the example.
- **Web:** put every call to the API in `apps/web/src/api.ts`. A component never calls `fetch`.
- **Design:** every screen, component and style follows @DESIGN.md. It is binding, not advice.
  Read it before you write UI. Every screen works on a phone, a tablet and a laptop (check it at
  375px), and everything clickable shows the pointer cursor. Never write a raw colour, radius or shadow; use the tokens in
  `apps/web/src/app/globals.css`. Reuse the 63 shadcn components in `apps/web/src/components/ui/`
  instead of building your own. Use a duration and ease token for every animation, move only
  `transform` and `opacity`, and never override the reduced motion block.
  Run `npm run dev` and open `/design` to see the whole system.
- **Environment:** one `.env` at the root of the code repo, for both apps. Add each new name to `.env.example`. The browser sees only names that start with `NEXT_PUBLIC_`, so never give a secret such a name.
- **Web features:** put each feature in its own folder, `apps/web/src/features/<ID>/`, so that two pairs do not change the same file.
- **Forms:** never show the browser's own error bubble. Every `<form>` follows "Forms" below.
- **Loading files:** every page has a `loading.tsx`. See "Loading files" below.
- **Languages:** the app is in English, Spanish and Arabic. Each new text gets all three in the same
  change. See "Languages" below.
- **API settings:** read them through `apps/api/app/config.py`.
- **API security:** every endpoint follows @SECURITY.md. It is binding. Read it before you write API code.
- **Packages:** web with `npm install <name> -w @toptable/web`, API with `uv add <name>` in `apps/api`. Commit the lock file. Tell the team.
- **Before a merge into `main`:** `npm run check` passes and `npm run dev` starts both apps.
- Read `README.md` of the code repo if a rule here is not clear.

## Forms
These apply to every form in the app: pages, panels, dialogs and drawers.

- Put `noValidate` on the `<form>`. Keep the normal rules on the inputs (`required`, `type`, `min`,
  `max`, `minLength`).
- Use `useFormErrors` from `apps/web/src/hooks/use-form-errors.ts`: call `check(form)` first on
  submit, give the form `onInput={clear}`, and show `errors[name or id]` under the field with
  `FieldError`. Set `aria-invalid` on that input. Every input needs a `name` or an `id` and a label.
- The sign-in forms use `Form` and `Field` from `features/auth/parts.tsx`, which do all of this.
- A field error goes under its field. An error of the whole form, such as a refused request, goes
  in `Alert variant="destructive"` above the submit button.
- Message text is in `apps/web/src/i18n/en.ts`. It says what to do, for example "Email is required."

## Loading files
- Every folder in `apps/web/src/app/` with a `page.tsx` also has a `loading.tsx`. Make both in the
  same change.
- It shows the shape of that page: `<PageSkeleton layout="..." />` from
  `apps/web/src/components/page-skeleton.tsx` (`list`, `cards`, `detail`, `form`, `viewer`, `auth`).
  A feature with its own skeleton exports that one.
- When the layout of a page changes, change its `loading.tsx` in the same change. If no layout fits,
  add one to `PageSkeleton`.
- The frame stays on the screen. A `loading.tsx` draws the content only, never a header or a menu.
- Data that loads inside a screen shows a `Skeleton` in its place (DESIGN.md section 7).

## Languages
The app is in English (`en`), Spanish (`es`) and Arabic (`ar`), and Arabic goes from right to left.
These apply to every new or changed text, also when the person does not ask for a translation. You
write the Spanish and the Arabic text yourself. All paths are in `apps/web/src/`.

| Where the English text is | Where Spanish and Arabic go |
|---|---|
| `i18n/en.ts` | The same key in `i18n/es.ts` and `i18n/ar.ts` |
| `messages/en.json` | The same key in `messages/es.json` and `messages/ar.json` |
| A message of the API, or a text that is still directly in a screen | The English text is the key, in `texts` of `messages/screens.es.json` and `messages/screens.ar.json` |

- Put a new text in `i18n/en.ts` or `messages/en.json`, not directly in a component. No test finds a
  text that is directly in a component.
- When you change or remove an English text, change or remove it in Spanish and Arabic too.
- Keep the values: the same `{name}` in a JSON text, the same arguments in a function.
- Use the classes for start and end, not for left and right: `ms-` `me-` `ps-` `pe-` `start-` `end-`
  `text-start` `text-end`. Arabic then changes the side by itself. If that is not possible, add a rule
  to `i18n/rtl.css`.
- Never compare a text of the page in code. It is different in each language. Compare an id or a code.
- Never write a text or a tab title back again and again, for example with a `MutationObserver`. The
  translation changes it too, and the page freezes.
- **Before you say it is done:** `npm run check` shows no line with "texts show in English". Then open
  the screen in Spanish and in Arabic (Settings, Language), and look at it once.

How it works: `kb/walkthrough/F16.md`. Not translated: emails, the text of the privacy policy, and
the names that people write.

## Read this first
- **Design rules for all UI (binding): @DESIGN.md**
- **Security rules for all API code (binding): @SECURITY.md**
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
- `kb/code-map.md`: where things are in the code repo. Read it before you search the code.
- `kb/tasks/<name>/`: notes of a task that has no feature card. The format is in `kb/tasks/README.md`.

**This repo is public.** The requirement text, the BRD, the analysis and the pitch exist only on Mukund's machine (see `.gitignore`). If a command names a file that is not here, continue without it. Never add an ignored file with `git add -f`.

## Finished work
The walkthrough in `README.md` is the single source of truth for finished work. GitHub builds it after each push from `kb/walkthrough/` and `kb/tests/`. Do not edit that part of the README. Each pair changes only the files of its own feature. The testers write `kb/tests/<ID>.md`.

When the state of a feature changes, update its file in the format of `kb/UPDATE-FORMAT.md`, also if the person did not use a command. Then run `node tools/build-readme.mjs --check` and correct what it lists.

## Track the work
The root repo shows who does what. Update it when the code changes, so the team does not need to read the code repo.

| Moment | Write in the root repo | Command |
|---|---|---|
| A pair starts a feature | `kb/walkthrough/<ID>.md` with the state "Building" | `/hk-start <ID>` |
| A feature is ready or changes | `kb/walkthrough/<ID>.md` | `/hk-finish <ID>` |
| Another pair tests it | `kb/tests/<ID>.md` | `/hk-test <ID>` |

- **Proof** is a commit of the code repo or a link to the hosted page. Write a commit as `commit <hash>`, and push it before you write it down.
- To see recent work, read the git history of both repos.

## Keep the memory current
Do this by yourself during the work. Do not wait for a command or a request. Update at each moment in the table, and check the list again before you end your turn.

| When | Update |
|---|---|
| You start work that has no feature card and needs more than one step | Find its folder in `kb/tasks/`, or make one from `_TEMPLATE/` |
| You make a decision, find a root cause or drop an approach | `context-and-decisions.md` of the task |
| A question has no answer, or gets one | `open-questions.md` of the task |
| A step is done, or the work stops | Status, date and next steps in the `README.md` of the task, and one line in its change log |
| You add, move or delete a folder, screen, endpoint, data model or shared part in the code | `kb/code-map.md` |
| The state of a feature changes | `kb/walkthrough/<ID>.md` (see "Finished work") |

- A quick question or a very small fix needs no task folder.
- For feature work, do not make a task folder. Use the feature files.
- Write only what you saw or ran. Mark a guess as a guess.
- Edit these files without asking. To commit and push them, follow "Share the work".
- At the end of your turn, say which of these files you changed.

## Share the work
Other people see a file only after it is pushed to `main` of its repo.

**Root repo: no need to ask.** In the root repo you may run `git commit`, `git pull --no-rebase` and `git push` on `main` by yourself, in that order. Say afterwards what you committed and pushed.

**Code repo: ask first.** In the code repo, never run `git commit`, `git switch -c` (a new branch) or `git push` on your own. Show what you changed, say what you want to run, and wait for the person to say yes. One yes is for one action, not for the rest of the session. You can always edit files without asking.

**Before you start**, in each repo that you will change: `git switch main`, then `git pull --no-rebase`. If there are changes that are not committed, stop and ask.

- **Root repo (`kb/`, docs):** always in this order: **commit, then pull, then push.** You do this without asking: commit the changed files on `main`, run `git pull --no-rebase`, then `git push`. Never push without the pull in between. The pull brings in the work of the other eight people, so everybody stays in sync. Write a commit message that says what changed, never "auto sync" or similar. On a merge conflict, stop and tell the person.
- **Do not leave work only on your machine.** When a piece of work in the root repo is done, commit, pull and push it, so the team sees it. In the code repo, ask the person to do it.
- **Code repo:** work on the branch of the feature. Merge into `main` in small pieces, only when the app starts and the check passes. Then push.
- **Code repo with no commit yet:** run `git switch -c main` before the first commit. The first commit has a `.gitignore` that ignores `.env`.
- **The push is refused:** pull with `--no-rebase` and push again. GitHub also changes the README of the root repo, so this is normal there.
- **Conflict:** keep the work of both pairs. Do not use `--ours` or `--theirs`. If you are not sure, ask the person to call the other pair.

## Rules
The workflow has steps, not fixed times. If the plan changes, help the person to adapt it. `/hk-next` suggests the next step.

1. Build only what the feature card asks for. If the card is not clear, ask the person. Do not guess.
2. The demo path comes first. A simple solution that works is better than a complete one that does not.
3. Follow the API contract exactly. If it must change, stop and tell the person to ask Abhishek.
4. Do not edit files `kb/00` to `kb/11` during a feature. Edit only `kb/walkthrough/<ID>.md` for your own feature, and `kb/tests/<ID>.md` for a feature that you test or fix. You can always update `kb/tasks/` and `kb/code-map.md` (see "Keep the memory current"). The `/hk-` commands of Mukund and Abhishek can change them.
5. Never write a key, a token or a password in the code or in `kb`. Use `.env`, and add the name only to `.env.example`. The app has its own `.env` and `.env.example` in the code repo.
6. Do not push to `main` with force. Do not delete the work of another person.
7. In the **code repo**, do not commit, do not make a branch and do not push without the permission of the person. In the **root repo** you commit, pull and push by yourself (see "Share the work").
8. Before you say that something works, run it. Say what you did not check.
9. **Check in the browser, but do not test it to death.** Open the screen, see that it draws,
   and try the main thing a person does on it. That is enough. Do not walk through every
   state, every room, every theme and every button unless the person asks, or unless you
   changed something that needs it. Chasing a small visual detail is slow, and in a hackathon
   the time belongs to the next feature. If something looks wrong, say so in one line and ask
   whether to fix it now or later.
10. Put a clear label on sample data in the product.
11. Write simple English: short sentences, active voice.
