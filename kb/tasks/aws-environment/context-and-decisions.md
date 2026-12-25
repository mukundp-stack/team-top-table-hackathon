# Context and decisions

## Context
- New settings: `FRONTEND_BASE_URL`, `DATABASE_URL`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET_NAME`.
- These are settings only. No code uses S3 or PostgreSQL yet, and no PostgreSQL driver is installed.
- In `develop`, the API saves its data in a SQLite file (`apps/api/app/store.py`), not in PostgreSQL. On the server the file is in the Docker volume `api-data`.
- On the server, `docker-compose.prod.yml` builds `DATABASE_URL` from the `POSTGRES_` values.
- PostgreSQL uses its password only when it creates the database. A later change in `.env` has no effect.
- A container on EC2 can use the IAM role only if the metadata hop limit of the machine is 2 or more.

## Decisions
| # | Date | Decision | Why | Who |
|---|---|---|---|---|
| 1 | 2026-12-25 | PostgreSQL in Docker | Choice of the owner of the stack | Abhishek |
| 2 | 2026-12-25 | One EC2 machine runs the API and the database | Choice of the owner of the stack | Abhishek |
| 3 | 2026-12-25 | The database has no public port on the server | Only the API needs it | Claude, for Abhishek |
| 4 | 2026-12-25 | PostgreSQL uses port 55432 on our own machines | Ports 5432 and 5433 were already in use on one of them | Claude, for Abhishek |
| 5 | 2026-12-25 | The setting is `DATABASE_URL`, not `DB_URL` | The server and the sign-in branch already use this name | Abhishek |
| 6 | 2026-12-25 | PostgreSQL only, through `db.py` and Alembic of the sign-in branch | One database setup for the whole API | Abhishek |

## Tried and dropped
_Nothing yet._

## Change log
- 2026-12-25, ABZig, renamed `DB_URL` to `DATABASE_URL` in `develop`, commit `b3085b4`. `main` has the old name until `develop` is merged into it.
- 2026-12-25, ABZig, pushed to `main` and `develop`. In `develop` all tests pass, both apps start, and the SQLite data stays after the API container is made again.
- 2026-12-25, ABZig, settings and Compose files written. Tested in Docker on a laptop, not on EC2.
- 2026-12-25, Het, S3 bucket checked with the project key from a laptop: upload, read, signed link and delete work, and a read with no key gets 403. The key cannot read the bucket settings (CORS, encryption, public access block), so these are not checked.
