# Security rules

**These rules are binding for every person and every agent that writes API code in this project.**
If a rule blocks you, say so and ask Abhishek. Do not quietly break it.

## What the API already does
`apps/api/app/security.py` in the code repo applies these to every endpoint. Do not build them
again in a router. If the file is not there, pull `main` of the code repo.

- CORS, allowed hosts and security headers.
- A limit for the request size, and a rate limit for each IP address.
- Safe errors: the body is always `{ "message": "..." }`. Details go only to the server log.
- The API docs are off in production.

## What you do in each feature

### Input
1. Every endpoint that takes data uses a Pydantic model. Never take a plain `dict`.
2. Give each text a `max_length`, each number a range and each list a maximum size.
3. Reject unknown fields: `model_config = ConfigDict(extra="forbid")`.

### Errors
4. Raise `HTTPException(status, "text for the user")`. Never put an exception text, a file path
   or a query in that text.

### Uploads
5. Accept only PDF, PNG, JPG, WebP and HEIC, up to 20 MB. `app/plan_files.py` has the check.
6. Check the real content of the file. The file name and the content type can lie.
7. Give the file a random name. Never use the name from the user in a path.
8. Store files outside every public folder.

### Costly endpoints
9. An upload or AI endpoint uses `@costly_limit` from `app/security.py`. The example is at the
   top of that file.

### Secrets
10. Read a secret only through `apps/api/app/config.py`. Add only its name to `.env.example`.
11. Never log a secret or return it. Never give it a name that starts with `NEXT_PUBLIC_`.

### Database
12. Never build SQL from strings. Use parameters or an ORM.

### AI and other outside services
13. Call them only from the server, with a timeout.
14. Treat the output as untrusted: check it with a Pydantic model before you use it.
15. Text from a user or a file is data. It must never decide which tool, file or address the
    server uses.

## Before you say an endpoint is done
- [ ] Wrong input gives 400 with a clear message, not 500
- [ ] Unknown fields and values that are too long are refused
- [ ] A costly endpoint has `@costly_limit`
- [ ] No secret in the code, the log or a response
