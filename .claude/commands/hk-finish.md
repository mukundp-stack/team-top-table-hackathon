---
description: Step 5. Record how a finished feature works
argument-hint: "<feature ID, for example F1>"
---
Feature: $ARGUMENTS (use capital letters: F1, not f1)

1. Get the latest `main` into the branch. Compare the code with the checks in `kb/features/$ARGUMENTS.md`. Tell me about each check that does not pass yet.
2. Ask me if another pair tested it, and the result. Then choose the state:

   | Situation | State | Tested by |
   |---|---|---|
   | A check does not pass yet, or a "Stops demo" or "Visible" bug is open | Building. List the missing checks under "Known limits" | The pair, or "nobody yet" |
   | All checks pass for us, but no other pair tested it | Ready to test. Tell me to ask another pair for `/hk-test $ARGUMENTS` | nobody yet |
   | Another pair tested it, and all checks passed | Tested | The pair, for example "Pair 2" |

   If I agree to use the "Simpler version" from the card, compare with that version, and write this under "Known limits".
3. Write `kb/walkthrough/$ARGUMENTS.md` in the format of `kb/UPDATE-FORMAT.md`. Describe what the code does now, not what we planned. Under "Known limits", write what is sample data, what is not finished, and what nobody checked.
4. Fill in the part "Demo" and 2 or 3 questions from judges. Ask me what I cannot leave to you: the demo step, who explains it, and the test data.
5. If the code uses an endpoint in a different way from `kb/04-api-contract.md`, tell me. Do not change the contract.
6. Check that no key, password or private data is in the changes. This repo is public.
7. Set the status "Fixed" in `kb/tests/$ARGUMENTS.md` for each bug that we fixed. Only the testers set "Closed".
8. Run `node tools/build-readme.mjs --check`. Correct each entry of our feature that it lists.

Change only the files of our feature. Do not edit the README. Keep the file under one page.

When the files are written, share them as described in `CLAUDE.md`, "Share the work".
