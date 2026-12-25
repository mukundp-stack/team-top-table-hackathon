import { TYPES } from "./home.js";
export const PROMPT = (w, h) => `The image is a 2D floor plan of one home. It is ${w} pixels wide and ${h} pixels high. Read it and return JSON only.

Use absolute pixel positions in this image. The origin is the top left corner.

{"is_plan": true or false,
 "labels": n,
 "walls": [{"x1":n,"y1":n,"x2":n,"y2":n,"kind":"outer"|"inner"|"railing"}],
 "openings": [{"kind":"entry"|"door"|"sliding"|"gap"|"window"|"vent","x":n,"y":n,"width":n}],
 "rooms": [{"name":"text on the plan","type":"${TYPES.join('"|"')}","corners":[[x,y],...],"size_m":[across,down] or null}],
 "north_deg": n or null}

Rules:
- labels: first count every room or space name that is printed on the plan. Then give one entry in "rooms" for each of them. Compare the two numbers again before you answer. Do not join two named spaces.
- If the photo is tilted, follow the lines as they appear. Do not make them straight.
- Walls: give the centre line of each wall. Give one long straight wall as one line, also when doors or windows are in it. Walls must meet at the corners. "railing" is the open edge of a balcony.
- Openings: x and y are the middle of the opening, on the centre line of its wall. width is in pixels along the wall. "entry" is the main door of the home (one only). "gap" is an open passage with no door. "vent" is a small high window, for example in a bathroom or a toilet. The opening between a room and its balcony is "sliding", also if it looks like a window.
- Rooms: keep the room name in the language of the plan. corners follow the centre lines of the walls around the room, in order. Include balconies, passages and bathrooms. A separate dining room has the type "dining". A room for prayer has the type "prayer". The open sides of a balcony are "railing", also if they look like a wall. Do not include the space outside the home.
- size_m: use the size printed for that room, changed to metres (1 foot = 0.3048 m, 1 inch = 0.0254 m). Put the size from left to right first, also if the plan prints it second: compare with the shape of the room. Use null if no size is printed. Never guess a size.
- north_deg: the clockwise angle from the top of the image to the north arrow. Use null if there is no north arrow.
- Ignore furniture, dimension lines, logos and watermarks.
- If the image is not a floor plan, return {"is_plan": false}.`;
