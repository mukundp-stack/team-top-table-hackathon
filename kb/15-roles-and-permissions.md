# 15. Roles and permissions (RBAC)

- **Source:** the FRD, section 1, and the newest `develop` code (`permissions.py`, `role-menu.ts`), Friday 25 December 2026
- **State:** the tabs and the action permissions match in both. The roles are not tested on the site yet.

## 1. Tabs for each role
The first tab is the page that opens after sign-in.

| Role | Tabs |
|---|---|
| Owner | **Overview**\*, Projects, Leads, Bookings\*, Team, Activity, Plan and payment\*, Settings\* |
| Admin (business) | The same as the owner |
| Architect | **Plans to check**, Projects, Settings |
| Executive | **Today**\*, Leads, Projects, Bookings\*, My agents, Activity, Settings\* |
| Agent | **Today**\*, Projects to share, My leads, My results, Settings\* |
| Individual | **My homes**, Images and clips\*, Settings\* |
| TwinNest admin (our team) | **Requests**, Businesses\*, Payments\*, Settings\* |
| Buyer with an account | **Saved homes**\*, Compare\*, My bookings\*, Settings\* |

\* The tab is in the menu, but it has no page of its own in the code yet.

A buyer can also open a shared link with no account.

## 2. Actions for each role

| Action | Owner | Admin | Architect | Executive | Agent | Individual |
|---|---|---|---|---|---|---|
| Open projects | Yes | Yes | Yes | Yes | Yes | Yes |
| Share a link | Yes | Yes | Yes | Yes | Yes | Yes |
| Add and correct a plan, create the 3D view | Yes | Yes | Yes | Yes | No | Yes |
| Try furniture and colours | Yes | Yes | Yes | Yes | No | Yes |
| Set the price and who can open the link | Yes | Yes | No | Yes | No | Yes |
| Work on leads | Yes | Yes | No | Yes | Yes | No |
| Create a booking record | Yes | Yes | No | Yes | No | No |
| See the activity of other people | Yes | Yes | No | Yes | No | No |
| Choose the executives of a project | Yes | Yes | Yes | No | No | No |
| Choose the agents of a project | Yes | Yes | No | Yes | No | No |
| Invite an agent | Yes | Yes | No | Yes | No | No |
| Invite an executive or an architect | Yes | Yes | No | No | No | No |
| Invite an admin | Yes | No | No | No | No | No |

The owner and the admin have one difference: only the owner can invite an admin. Nobody can invite an owner.

## 3. What data each role sees

| Role | Projects | Leads | Activity |
|---|---|---|---|
| Owner, Admin | All of the business | All | Everybody |
| Architect | All of the business | None | None |
| Executive | Those they made or received | Their own, and those of agents they invited | Their own and their agents |
| Agent | Only those they received | Only their own | Only their own numbers |
| Individual | Only their own homes | None | None |

## 4. Sample accounts
One for each role. The password is `SAMPLE_PASSWORD` in the `.env` of the code repo. `npm run db:sample` makes them.

| Role | Email |
|---|---|
| Owner | owner@demo.example.com |
| Admin (of a business) | admin@demo.example.com |
| Architect | architect@demo.example.com |
| Executive | executive@demo.example.com |
| Agent | agent@demo.example.com |
| Individual | individual@demo.example.com |

## 5. Where it is in the web app
The web only hides what a role cannot do. The API checks each request again.

| What | File (code repo) |
|---|---|
| Tabs of each role, and the "not for your role" page | `apps/web/src/components/shell/role-menu.ts` |
| Actions of each role: `can(role, action)` and `rolesToInvite(role)`. A copy of `apps/api/app/permissions.py` | `apps/web/src/lib/permissions.ts` |
| A test that pins section 2 of this file | `apps/web/src/lib/permissions.test.ts` |
| A page that shows sections 1 and 2 from the code | `/roles` (no menu link, like `/design`) |

What the web hides now:
- "Add a plan" on Projects: only roles with "Add and correct a plan".
- "Invite people" on Team: only roles that can invite somebody.
- The status "Booked" on a lead: only roles that can create a booking. An agent does not see it.
- Pages of another role show "This page is not for your role".
- The top bar has no "View as" switcher. The menu shows only the tabs of section 1; the "Sample home" links show only to a visitor.

Not done yet:
- The API still lets an agent set a lead to "Booked" (`routers/leads.py`). The F20 pair must add the check.
- The price on "Finish the project" is still shown to the architect. See question 1 below.

## 6. To decide
1. **Price:** the architect cannot set a price, but the page "Finish the project" asks for one. Suggestion: hide the price there for the architect. The executive sets it later.
2. **Leads from the link of an architect:** the architect can share a link but cannot see leads. Suggestion: these leads go to the executive of the project. If there is none, they go to the owner.
