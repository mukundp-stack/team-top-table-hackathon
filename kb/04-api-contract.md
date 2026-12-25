# 04. API contract

- **Owner:** Abhishek. A change needs a message to the full team.
- **Status:** F1 (plans) is built and waits for the OK of Hardik and Dev. The other endpoints are not in this file yet

Copy this block for each endpoint:

### POST /example
- **Feature:** F1
- **Request:** `{ "name": "text" }`
- **Response 200:** `{ "id": "text", "status": "ready" }`
- **Errors:** 400 wrong input, 500 server error. Body: `{ "message": "text for the user" }`

## The home format
Every feature that shows a home reads this JSON. The code is `apps/api/app/home_format.py`, and the types for the web are in `apps/web/src/api.ts` (`PlanHome`).

- **All lengths are in metres.** x goes right and y goes down, from the top left of the plan.
- `unit` (`m`, `cm`, `mm`, `ft`, `in`) tells how the plan prints its sizes. A screen converts metres to it. It never changes the data.
- A room is a list of corners, so an L shape is possible. Rooms that share a wall share its line. This line has no thickness: see `wallBlocks`.
- `x` and `y` of a door or a window are its centre. The server always puts it on a wall.
- `walls` are calculated from the rooms. They come with the answer, and nobody saves them.

```json
{
  "unit": "ft", "sizesKnown": true, "wallHeight": 2.7, "northDeg": 90,
  "address": { "name": "Pune", "lat": 18.5, "lon": 73.8, "timezone": "Asia/Kolkata" },
  "floors": 8, "unitFloor": 3,
  "rooms": [{ "id": "room-1", "name": "Bedroom", "type": "bedroom", "corners": [[0, 0], [3.6, 0], [3.6, 4], [0, 4]],
              "printedSize": "11'-10\" x 13'-1\"", "note": null }],
  "openings": [{ "id": "door-1", "kind": "door", "x": 3.6, "y": 1.4, "width": 0.9, "main": false, "note": null }],
  "wallBlocks": [{ "x1": 3.5, "y1": 0, "x2": 3.7, "y2": 0.95 }],
  "furniture": [{ "id": "bed-1", "kind": "doubleBed", "x": 1.8, "y": 1.1, "width": 1.6, "depth": 2, "turn": 0 }]
}
```

- `northDeg`: compass direction of the top of the plan (0 is north, 90 is east). `null`: ask the user.
- `sizesKnown: false`: the plan shows no sizes. The sizes are a guess until the user gives one wall.
- `note`: why a person must look at this value. `null`: nothing looks wrong.
- `wallBlocks`: the walls as the plan draws them, with their thickness. Each block is a rectangle: left `x1`, top `y1`, right `x2`, bottom `y2`. At most 600.
- `furniture`: the furniture that the plan draws. `x` and `y` are the centre, and `width` goes along the back. `turn` is where the back is on the plan: 0 up, 90 right, 180 down, 270 left. At most 200.
- Furniture kinds: doubleBed, wardrobe, sofa, diningTable, coffeeTable, tvUnit, kitchenCounter, toilet, basin.
- `wallBlocks` and `furniture` are optional. An empty list means that we could not find them: use the rooms only. `PUT /plans/{id}/home` saves the full home, so send both lists back.
- Room types: living, kitchen, dining, mainBedroom, bedroom, toilet, prayer, store, stairs, hall, balcony, other.

| | Hardik's sample (`plan-to-home/sample.ts`) | Dev's homes (`F4-F8/home.ts`) |
|---|---|---|
| Unit | Centimetres: multiply by 100 | The same |
| Room | Rectangle `x, y, width, depth` | Rectangle `x, y, w, d` |
| Opening | Side of a room and `offset` | The same centre `x, y` |

The converter to these two formats is not built yet.

## Plans (F1)
All endpoints need a sign-in. Owner, admin, architect, executive and individual can use them. Agent and buyer get 403. A person sees their own plans and the plans of their business. Only the person who added a plan can correct it.

**States:** `reading` (Reading), `check` (Check the plan), `ready` (3D ready), `failed` (Failed, the reason is in `message`).

| Endpoint | Request | What it does |
|---|---|---|
| `POST /plans` | Form: `name`, `file` (50 MB or less), optional `projectId` and `scope` | Saves the file and answers 202 at once. With a `scope`, the reading starts in the background. Without it, the plan waits in the state `check` until you send a scope |
| `GET /plans` | | `{ "plans": [...] }` with id, name, status, message, projectId, scope, canEdit, createdAt, updatedAt |
| `GET /plans/{id}` | | One plan. Ask again each 2 seconds while the status is `reading` |
| `POST /plans/{id}/read` | `{ "scope": "floor" }` | Unit, floor or building: finds only these plans in the file, and reads the plan if there is one only. Also changes the scope later. The corrections of the plan then go away |
| `POST /plans/{id}/read` | `{ "choice": 1 }` or `{ "choice": null }` | Reads the selected plan of the file. `null`: try again after a failure |
| `GET /plans/{id}/pages/{n}` | | Page n as a JPG, to show beside the values |
| `GET /plans/{id}/original` | | The file of the user. Nothing changes it |
| `PUT /plans/{id}/home` | The full home | Saves names, doors, windows, wall height, unit, north, address, floors |
| `POST /plans/{id}/room-size` | `{ "roomId": "room-1", "width": 4.2, "depth": 4 }` | One of the two is enough. The rooms behind the wall move too |
| `POST /plans/{id}/known-size` | `{ "roomId": "room-1", "wall": 0, "length": 4 }` | Calculates all sizes from one wall. Wall 0 starts at the first corner |
| `POST /plans/{id}/confirm` | | "Create 3D view". The status becomes `ready` |

The answer for one plan is the summary with `pages`, `pagesInFile`, `isPhoto`, `choices`, `choice`, `home`, `walls` and `needs`.

- `scope`: what the user wants to see: `unit` (one flat, house, shop or office), `floor` (all units of one floor) or `building` (one floor plan that repeats on each floor). `null`: not selected yet. Ask the user. Plans from before this change have a home and no scope.
- `choices`: the plans of the selected scope, each with `page`, `label`, `kind` (`unit`, `floor` or `null` when the plan does not tell it) and `box` (left, top, right, bottom, from 0 to 1). When the file has no plan of this scope, all plans come, and the screen says so. With two or more, `choice` and `home` are `null` until the user selects one.
- We read all pages of a PDF, up to 100. A longer PDF fails with a message. `pages` and `pagesInFile` are the same number.
- `needs`: what the user must give, with `code` (closedRoom, sizes, north, address, floors, unitFloor), `message` and `blocks`. While one has `blocks: true`, `confirm` gives 409. For a floor or a building, `sizes` does not block, so the sizes stay a guess: say this on the screen. For a building, `floors` blocks and `unitFloor` does not come.
- Each correction sets the status back to `check`, so the user confirms again.
- For the address search, use `GET /conditions/address`.
- **Errors:** 400 wrong input or file, 401 not signed in, 403 role, 404 no access, 409 wrong state, 429 too many, 503 file store. Body: `{ "message": "text for the user" }`
