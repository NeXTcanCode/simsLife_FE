# simsLife_FE
# SimLife — Frontend

A life-simulator web app for creating and following characters ("Sims") through their story. Build a character, unlock relationships, and see journal events unfold over time.

Built with **React 18 + Redux Toolkit + Vite**, styled with **Bootstrap 5**.

## Features

- **Sim creator** — describe a character; the app generates their profile and relationships.
- **Sim profiles** — full character view with a relationship graph and recent life events.
- **World feed** — browse all Sims and the shared event/journal timeline.
- **Story events** — journal entries with random inspiration and user choices that shape the story.
- **Auth** — token-based register/login; API token stored in `localStorage`.

## Tech stack

- [React](https://react.dev) 18
- [Redux Toolkit](https://redux-toolkit.js.org) + [react-redux](https://react-redux.js.org)
- [React Router](https://reactrouter.com) v6
- [Vite](https://vitejs.dev)
- [Axios](https://axios-http.com) (API client with Bearer auth)
- [Bootstrap](https://getbootstrap.com) 5
- [react-hot-toast](https://react-hot-toast.com) (notifications)

## Getting started

```bash
# install deps
npm install

# dev server
npm run dev

# production build
npm run build

# preview the build
npm run preview
```

## Configuration

Set the API base URL via an env file:

```bash
cp .env.example .env
```

```env
VITE_API_URL=http://localhost:5001/api
```

Defaults to `http://localhost:5001/api`. A backend must be running — this is a frontend-only repo.

## Project structure

```
src/
  api/axiosClient.js      Axios instance, Bearer token, 401 redirect
  components/             SimCreateForm, SimPreview, SimCard, EventFeed,
                          RelationshipGraph, WorldNav
  pages/                  Dashboard, WorldPages, SimProfile, AuthPage
  store/                  Redux store + auth/sim/event slices
  App.jsx                 Routes (protected by auth token)
  index.jsx               Entry
```

### Routes

| Path            | Description                        |
|-----------------|------------------------------------|
| `/`             | Dashboard (protected)              |
| `/sims`         | World feed — all Sims              |
| `/sims/:id`     | Single Sim profile                 |
| `/events`       | Shared event/journal timeline      |
| `/login`        | Sign in                            |
| `/register`     | Create account                     |

All app routes redirect to `/login` when no auth token is present.

## Redux

Store uses `configureStore` with three slices: `auth`, `sims`, `events`. A custom middleware shows success/error toast notifications for async thunks.

## License

Private / project-specific — no license declared.
