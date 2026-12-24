---
description: Step 5. Test a feature that another pair built
argument-hint: "<feature ID, for example F1>"
---
Feature: $ARGUMENTS

You are the tester, not the builder. Do not fix the code.

1. Get the latest `main`. Start the app with the command in `kb/05-tech-stack.md`, or use the hosted link. Write the commit that you test.
2. Read `kb/features/$ARGUMENTS.md`. Make a short flow of the feature from the card, not from the code.
3. Run each pass/fail check on the running product. If you cannot run a check, tell me the exact steps, and I will do them.
4. Then try to break it: wrong input, empty input, a very large file, a double click, a refresh in the middle, a slow connection, a small phone screen.
5. Report: passed, failed, and **not checked**. Do not mark a check as passed if you only read the code.
6. Write the result to `kb/tests/$ARGUMENTS.md`, in the format of `kb/UPDATE-FORMAT.md`: one test case for each check on the card and for each edge case that you tried, and one row for each bug. If a bug has the status "Fixed", test it again and set it to "Closed" or "Open". Then run `node tools/build-readme.mjs --check`.
7. Give me one message for the pair that built it: passed or failed, the commit, our pair, and the bugs. Ask them to run `/hk-finish $ARGUMENTS` again with this result. That command updates `kb/walkthrough/$ARGUMENTS.md`.

When the file is written, share it as described in `CLAUDE.md`, "Share the work".
