# 04. API contract

- **Owner:** Abhishek. A change needs a message to the full team.
- **Status:** not agreed

Copy this block for each endpoint:

### POST /example
- **Feature:** F1
- **Request:** `{ "name": "text" }`
- **Response 200:** `{ "id": "text", "status": "ready" }`
- **Errors:** 400 wrong input, 500 server error. Body: `{ "message": "text for the user" }`
