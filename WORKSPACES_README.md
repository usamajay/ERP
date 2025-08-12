# Workspace Add-on (npm workspaces)

This adds a root `package.json` so you can manage **backend** and **frontend** from the repo root.

## Install (one-time)

1) At the repo root, run:
   npm install
   npm run bootstrap

- `npm install` installs the root dev dependency (`concurrently`).
- `npm run bootstrap` installs **all workspaces** (`backend` and `frontend`).

## Run both apps together (dev)

npm run dev

- Starts backend (http://localhost:4000) and frontend (http://localhost:3000).

## Useful scripts

- `npm run dev:backend` — backend only
- `npm run dev:frontend` — frontend only
- `npm run build` — builds backend then frontend
- `npm run start:backend` — starts compiled backend
- `npm run start:frontend` — starts frontend in production mode