# AWS environment

- **Goal:** Run the API and PostgreSQL on AWS, with every setting in an `.env` file that git ignores.
- **Owner:** ABZig
- **Status:** Doing. The code part is written and tested, but not committed. Nothing is set up in AWS yet
- **Updated:** 2026-12-25

## Where the code is
Changes on a local copy of `main` in the code repo, not committed: `docker-compose.prod.yml` (new),
`docker-compose.yml`, `.env.example`, `.gitignore`, `package.json`, `README.md` and
`apps/api/app/config.py`.

## Next steps
1. Commit and push the code part.
2. Get AWS access that works, then make the S3 bucket, the IAM role and the EC2 machine.
3. Add HTTPS for the API. It needs a domain name.

## How to run or check it
- On your machine: `npm run db:up` starts PostgreSQL on port 55432.
- On the server: follow "Run on the server (EC2)" in the `README.md` of the code repo.

## Files
| File | What it holds |
|---|---|
| `context-and-decisions.md` | Findings, decisions, change log |
| `open-questions.md` | Questions and answers |
