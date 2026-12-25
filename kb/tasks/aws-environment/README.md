# AWS environment

- **Goal:** Run the API and PostgreSQL on AWS, with every setting in an `.env` file that git ignores.
- **Owner:** ABZig
- **Status:** Doing. The code part is written and tested, but not committed. The S3 bucket exists and works. The IAM role and the EC2 machine are not confirmed
- **Updated:** 2026-12-25

## Where the code is
Changes on a local copy of `main` in the code repo, not committed: `docker-compose.prod.yml` (new),
`docker-compose.yml`, `.env.example`, `.gitignore`, `package.json`, `README.md` and
`apps/api/app/config.py`.

## Next steps
1. Commit and push the code part.
2. Make the IAM role and the EC2 machine. The S3 bucket is ready.
   Before the browser uploads to S3 directly, set the CORS rules of the bucket with an admin account.
3. Add HTTPS for the API. It needs a domain name.

## How to run or check it
- On your machine: `npm run db:up` starts PostgreSQL on port 55432.
- On the server: follow "Run on the server (EC2)" in the `README.md` of the code repo.

## Files
| File | What it holds |
|---|---|
| `context-and-decisions.md` | Findings, decisions, change log |
| `open-questions.md` | Questions and answers |
