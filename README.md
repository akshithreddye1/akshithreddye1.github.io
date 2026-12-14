# Prism Media — agency app

Live app: https://prism-media.netlify.app

One app for the agency's owner, team members and clients.

- **The admin** (the owner, akshithreddye1@gmail.com — the only admin) manages clients, services, projects, tasks, invoices and team, and approve who can sign in.
- **Team members** see their tasks, upload work, comment and apply for leave.
- **Clients** see their projects, review and approve work, approve social posts, chat with the team and raise requests.

## Screens
- **Work:** dashboard, projects, tasks (drag-and-drop board), approvals, calendar, content calendar, messages
- **Clients & sales:** clients, leads & follow-ups (pipeline, WhatsApp/call buttons, convert to client), services, finance
- **Team:** team, attendance (check-in, end-of-day reports, office hours), time per client (timer, ₹ per hour per client), reports
- **Admin:** access requests, role access (choose what each role or person can see), change history (every add/change/delete, CSV export)
- **Team members** also get *My day*: check in, today's tasks, posts and follow-ups, and an end-of-day report.

## How sign-in works
1. A new person signs in with Google (Gmail) and fills in a few details.
2. The admin approves them as a client or team member on the **Access** page.
3. The admin can also add someone in advance. When that person signs in with the same Gmail, they're approved automatically.
4. There is only one admin, the owner. The database refuses to make anyone else an admin.

## Tech
- Frontend: a single `index.html` (plain JavaScript), installable as an app (`manifest.webmanifest`, `sw.js`).
- Backend: Supabase (Postgres with row-level security, Google sign-in (mobile-number sign-in is built but switched off until an SMS provider is connected — set `PHONE_LOGIN` to true in index.html), file storage, realtime updates).
- Hosting: Netlify, deployed automatically from this repository.

The Supabase key in `index.html` is the public (publishable) key. It's meant to be in the browser; the data is protected by the database's row-level security rules.
