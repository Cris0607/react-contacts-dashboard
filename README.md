# React Contacts Dashboard

A read-only contact directory built with React. Browse fictional contacts supplied by JSONPlaceholder and open a contact's profile to see their email, phone, company, and website.

**Stack** · React 19 · TypeScript 6 · Vite 8 · React Router 8 · Bootstrap 5.3

## Project status

This guide describes `feature/contacts-api-routing` at `59fb8e0` and its documentation branch. `main` contains the reusable contact list and row components. REST loading, routing, and contact details are on the feature branch.

## How it works

| Route | View |
| --- | --- |
| `/` | Home |
| `/contactos` | Contact list |
| `/contactos/:id` | Contact detail |
| Other paths | Not-found page |

[`src/components/`](src/components) contains the shared navigation, list, and row components. [`src/pages/`](src/pages) contains the routed views. The [contact service](src/services/contactsService.ts) uses `fetch` for `GET /users` and `GET /users/{id}` against [JSONPlaceholder](https://jsonplaceholder.typicode.com/users), checks HTTP status, and returns typed results. Both list and detail render loading and error states. Detail request failures currently share the same user-facing message.

## Run locally

Use Node.js 24.15+ in the 24.x line and npm. The public sample API requires internet access. Its base URL is set in the contact service.

```sh
git clone --branch feature/contacts-api-routing https://github.com/Cris0607/react-contacts-dashboard.git
cd react-contacts-dashboard
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite and open the printed local URL |
| `npm run lint` | Run Oxlint |
| `npm run build` | Run the TypeScript build and create `dist/` |
| `npm run preview` | Serve an existing production build locally |

A static host needs an `index.html` fallback for direct visits to nested routes. The repo has no automated test script. For a manual check, open the list and a detail, refresh the detail URL, and try an unavailable contact and an unmatched route.

## Contributions

Cristhian built the reusable list and row components (`4411369`), connected them to the REST service (`35486b9`), and added route navigation and dynamic contact details (`ec58f1c`, `59fb8e0`).

**Author** · [Cristhian Guamán](https://github.com/Cris0607)
