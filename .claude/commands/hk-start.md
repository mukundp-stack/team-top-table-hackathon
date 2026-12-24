---
description: Step 5. Plan and build one feature
argument-hint: "<feature ID, for example F1>"
---
Feature: $ARGUMENTS (use capital letters: F1, not f1)

1. Get the latest `main` (see "Share the work" in `CLAUDE.md`). Then read `kb/features/$ARGUMENTS.md`, `kb/04-api-contract.md`, `kb/05-tech-stack.md` and `kb/01-scope.md`. Check these points before you plan:
   - No card after the pull: stop. Tell me to ask Mukund to push it.
   - No tech stack or no command to start the app: stop. Tell me to ask Abhishek to run `/hk-stack`.
   - The API contract is not agreed: tell me which endpoints of this card Abhishek must confirm.
   - A Should or Could feature, while a Must feature has no tested walkthrough: warn me and wait.
2. Read the walkthrough of each feature that this one needs.
3. Give a plan of 10 lines at most: files, order, and the first small part that we can see working. List what is not clear in the card.
4. Wait for my "go". Then work on a branch with the name `$ARGUMENTS-<short-name>`.
5. Create `kb/walkthrough/$ARGUMENTS.md` in the format of `kb/UPDATE-FORMAT.md`, with the state "Building", and push it. Then the team sees who builds what.
6. Build the smallest version that passes the first check. Run it. Then do the next check.
7. Merge each working piece into `main` and push it. Do not wait until the full feature is ready.
8. If the full version does not work, use the "Simpler version" on the card. Tell me before you change to it.
9. If another part is not ready, use sample data in the shape of the API contract, and label it.
