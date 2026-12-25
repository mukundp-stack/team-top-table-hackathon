---
description: Step 4. Confirm the tech stack and complete the shared app (Abhishek, Mangesh)
---
Get the latest `main` (see "Share the work" in `CLAUDE.md`). Read `kb/01-scope.md`, `kb/05-tech-stack.md`, `kb/08-integrations.md` and the cards that exist. If the scope is not locked, say so. If `kb/05-tech-stack.md` has a draft, start from it.

1. Run `node -v` here, and ask me for the version on the other machines. Choose tools that run on all of them, or list who must update Node first.
2. The code repo already has an app (React and FastAPI, see `kb/05-tech-stack.md`). Keep it, unless Abhishek says to change it. Suggest what is missing: database, AI, hosting. Give one reason for each part. Prefer one app in one repo. If the camera, the microphone or the location is necessary, the phone needs an HTTPS link.
3. Wait for the "go" of Abhishek. Then fill in `kb/05-tech-stack.md`: the choices, the versions, and the commands to install, start and test.
4. Complete the app in the code repo, on a branch. Add only what is missing:
   - one empty page for each Must feature, with a menu
   - one test endpoint, and sample data in the shape of the API contract
   - a separate folder for each feature, so that two pairs do not change the same file
   - a short check that shows that the app starts
5. Run it and show me the result. Then merge it into `main`.
6. List the steps to put `main` on the hosted link. Mangesh does the steps that need an account. Open the hosted link on a real phone and write it in `kb/05-tech-stack.md`.

**No pair starts a feature before this app is on `main`.** Do not install a paid service or create an account.

When the files are written, share them as described in `CLAUDE.md`, "Share the work".
