# Open questions

## Open
| # | Question | Why it matters | Who must answer | Proposed answer |
|---|---|---|---|---|
| 1 | Where do we host the API? | Production needs `APP_ENV`, `CORS_ORIGINS` and `ALLOWED_HOSTS`. Behind a proxy it also needs `FORWARDED_ALLOW_IPS`, or all users share one rate limit | Abhishek | Set them when we choose the host |
| 2 | Is 120 requests a minute enough for the demo? | Judges on one Wi-Fi can share one IP address | Abhishek | Raise `RATE_LIMIT` on the hosted server if needed |

## Answered
_Move a question here with its answer and the date. Do not delete it._

| # | Question | Answer | Date |
|---|---|---|---|
