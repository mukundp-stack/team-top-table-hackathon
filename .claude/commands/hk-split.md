---
description: Step 4. Suggest owners, build order and the API contract
---
Get the latest `main` (see "Share the work" in `CLAUDE.md`). Read `kb/01-scope.md`, `kb/03-frd.md`, all cards in `kb/features/`, `kb/04-api-contract.md` and `kb/06-log.md`.

1. Show which feature needs which other feature. Give the build order.
2. Ask me for the names in the three developer pairs, if I did not give them.
3. Give each Must feature one owner pair and one different tester pair. Balance the work. Each pair owns whole features, front end and back end.
4. Say which sample data each pair needs, so that nobody waits for another pair.
5. Check the API contract: each card has its endpoints, and the same field has the same name in all places. List the problems for Abhishek. After Abhishek agrees, correct the contract and set its status to "agreed" with the time.
6. After I agree, write the owners on the cards. Then print rows for the tracker, separated by tabs, in this order: ID, Feature, Priority, Owner pair, Tester pair.

When the files are written, share them as described in `CLAUDE.md`, "Share the work".
If `kb/05-tech-stack.md` is empty or there is no app on `main`, tell Abhishek to run `/hk-stack` before a pair starts.
