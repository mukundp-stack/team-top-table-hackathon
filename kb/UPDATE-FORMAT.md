# Update format

Each person's Claude uses this format to update the repo. The README, the tracking sheet, the tests and the presentation all use these details. If a detail is missing, the README shows it under "Correct these entries".

## When to update

| When | File | Command |
|---|---|---|
| You start a feature | `kb/walkthrough/F1.md`, state "Building" | `/hk-start F1` |
| A part works, or something blocks you | The same file | `/hk-finish F1` |
| You test the feature of another pair | `kb/tests/F1.md` | `/hk-test F1` |
| You fixed a bug | Set the bug to "Fixed" in `kb/tests/F1.md` | `/hk-finish F1` |

Copy the file from `_TEMPLATE.md` in the same folder. Keep the names of the lines and the columns exactly as they are.

## Details in `kb/walkthrough/F1.md` (the builders write it)

| Detail | Allowed values | Used for |
|---|---|---|
| Priority | Must, Should, Could | Tracker |
| State | Building, Ready to test, Tested | Tracker, README |
| Built by, Tested by | "Pair 1". If nobody tested it: "nobody yet" | Tracker, presentation |
| Front end, Back end | Not started, Building, Done, Not needed | Tracker |
| Joined | Yes, No. "Yes" means that the front end uses the real back end | Tracker |
| Demo step | The number of the step in `kb/01-scope.md`, or "none" | Presentation order |
| Proof | A commit or a link to the hosted page | Tracker |
| Blocked by | One short reason, or "nothing" | Tracker |
| Updated | Day and time, for example "Fri 3:40 PM" | Tracker |
| What the user can do, Flow, Logic | Text | Walkthrough, new test cases |
| Known limits | Text. Be honest | Answers for the judges |
| Demo | Show, Say, Test data, If it fails, Who explains it | Presentation script |
| Questions from judges | Question and short answer | Q&A |

## Details in `kb/tests/F1.md` (the testers write it)

| Detail | Allowed values |
|---|---|
| Test case ID | T1, T2 ... First the checks on the card, then the edge cases |
| Steps, Expected result | Short. Another person must be able to repeat them |
| Result | Pass, Fail, Not checked |
| Bug ID | BUG1, BUG2 ... |
| Level | Stops demo, Visible, Small |
| Status | Open, Fixed, Closed. The builders set "Fixed". The testers set "Closed" |

**"Tested" is allowed only if** another pair tested the feature, no test case has the result "Fail" or "Not checked", and no bug with the level "Stops demo" or "Visible" is open.

## Example

`kb/walkthrough/F1.md`

```markdown
# F1: Upload a photo

- **Priority:** Must
- **State:** Tested
- **Built by:** Pair 1
- **Tested by:** Pair 2
- **Front end:** Done
- **Back end:** Done
- **Joined:** Yes
- **Demo step:** 2
- **Proof:** commit 2416bc2
- **Blocked by:** nothing
- **Updated:** Fri 3:40 PM

## What the user can do
Upload a photo and see the result in 10 seconds.

## Demo
- **Show:** Open "Upload", choose photo-1.jpg, press "Check".
- **Say:** "The user needs one photo and no training."
- **Test data:** `sample/photo-1.jpg`
- **If it fails:** Press "Use the saved result".
- **Who explains it:** Pair 1
```

`kb/tests/F1.md`

```markdown
| ID | Steps | Expected result | Result | Note |
|---|---|---|---|---|
| T1 | Upload photo-1.jpg | The result shows in 10 seconds | Pass | 7 seconds |
| T2 | Upload a PDF | "Choose a photo" shows | Pass | |

| ID | Level | What is wrong, and steps to repeat | Found by | Status |
|---|---|---|---|---|
| BUG1 | Visible | The button is cut off on a small phone. Open "Upload" at 360 px | Pair 2 | Closed |
```
