# Team Top Table: hackathon

## Walkthrough: what is finished

This is the single source of truth for finished work. **Do not edit this part.** It updates itself after each push, from the files in `kb/walkthrough/` and `kb/tests/`.

<!-- walkthrough:start -->
**0 of 8 recorded features are tested. Bugs that are not closed: 0.**

| Feature | Priority | State | Built by | Tested by | Tests passed | Bugs | Blocked by |
|---|---|---|---|---|---|---|---|
| [F1: 2D to 3D](kb/walkthrough/F1.md) | Must | Building | Abhishek (plan reading, API), Hardik (screens) | nobody yet | none | 0 | Hardik verifies the 3D screens |
| [F10: Video clips](kb/walkthrough/F10.md) | Should | Ready to test | Hardik | nobody yet | none | 0 | nothing |
| [F11: Export and share](kb/walkthrough/F11.md) | Must | Ready to test | Harsh Pathak | nobody yet | none | 0 | nothing |
| [F12: Unit comparison](kb/walkthrough/F12.md) | Should | Ready to test | Harsh Pathak. Abhishek: more buildings, the 3D comparison and the page "Compare" | nobody yet | none | 0 | nothing |
| [F16: Languages](kb/walkthrough/F16.md) | Should | Building | Harsh Pathak | nobody yet | none | 0 | the texts and the layout in screens of other features need the OK of their owners |
| [F19: Roles and link access](kb/walkthrough/F19.md) | Must | Ready to test | Harsh Pathak | nobody yet | none | 0 | nothing |
| [F22: Subscriptions and payment](kb/walkthrough/F22.md) | Should | Building | Het | nobody yet | none | 0 | The approval of the plans by Mukund, and international cards in the Razorpay account |
| [F23: Privacy policy and consent](kb/walkthrough/F23.md) | Should | Ready to test | Harsh Pathak | nobody yet | none | 0 | nothing |

<!-- walkthrough:end -->

## How to add your work

| What | Where | Who writes |
|---|---|---|
| How a feature works | `kb/walkthrough/F1.md`, one file for each feature | The pair that built it, with `/hk-finish F1` |
| Test cases and bugs | `kb/tests/F1.md`, one file for each feature | The pair that tested it, with `/hk-test F1`. The builders set "Fixed", the testers set "Closed" |
| Hosting and setup | `kb/05-tech-stack.md` | Abhishek and Mangesh |
| Notes of work with no feature card | `kb/tasks/<name>/` (see [rules](kb/tasks/README.md)) | The pair that owns the task. Claude updates it during the work |
| Where things are in the code | [`kb/code-map.md`](kb/code-map.md) | Claude, when the code changes. Each pair only its own rows |

**Use the format in [UPDATE-FORMAT.md](kb/UPDATE-FORMAT.md).** It lists each detail that the tracker, the tests and the presentation need.

Each pair changes only the files of its own feature. Then nobody has to wait, and nobody overwrites the work of another pair.

**Status for everyone:** [tracking sheet](https://docs.google.com/spreadsheets/d/1r7teqCUeDLoa0mK6OsdK5qge9fMp5LzsA0YrK16Qrfc/edit) (view only, for people at Zignuts).

## Start

1. Send your GitHub user name to Mukund. You can push only after you accept the invitation.
2. Clone this repo and open Claude Code in the folder. Use the same main version of Node as the team (`node -v`).
3. Run `npm run setup`. It clones the code repo into `core/`, with SSH, ID and password, or an AWS token.
4. Copy `.env.example` to `.env` and add the keys that Mangesh gives you.
5. Run `git config pull.rebase false` one time. Then `git pull` also works when two people changed something.
6. Type `/hk` to see the team commands.

To run the app, go to the code repo, install [uv](https://docs.astral.sh/uv/), then run `cp .env.example .env`, `npm run setup` and `npm run dev`. All commands are in [05-tech-stack.md](kb/05-tech-stack.md).

This repo is the shared knowledge base. The code is in its own repo in `core/`. This repo ignores `core/`, so commit and push code inside that folder.

> **This repo is public.** Never commit a key, a password, client data or a private document.

| Command | Who | Use |
|---|---|---|
| `/hk-next` | All | Not sure what to do, or something changed: get the next step |
| `/hk-stack` | Abhishek, Mangesh | Choose the tech stack and create one shared app. Run it before a pair starts |
| `/hk-split` | Abhishek, Mukund | Suggest the owners, the build order and the API contract |
| `/hk-integrations` | Abhishek, developers | Get one free and one paid option for each outside service |
| `/hk-start F1` | Developers | Plan and build a feature |
| `/hk-test F1` | Another pair | Test a feature against its card, and record the bugs |
| `/hk-finish F1` | Developers | Record how the feature works |
| `/hk-check` | All | See what is done and what is at risk |
| `/hk-track` | Mukund | Update the tracking sheet from this repo |

Pull before you start a feature. `main` must always work.
