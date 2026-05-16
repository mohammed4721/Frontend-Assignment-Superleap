# Mini Lead CRM

A Level 1 frontend assessment — polished lead management CRM built with React, Vite, TanStack Query, and json-server.

## Tech Stack

- React + Vite
- React Router DOM
- Tailwind CSS
- Axios
- TanStack Query
- React Hook Form + Zod
- Sonner (toasts)
- json-server (mock API)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the mock API (terminal 1)

```bash
npm run api
```

Runs json-server at `http://localhost:3000` with seed data from `db.json`.

### 3. Start the dev server (terminal 2)

```bash
npm run dev
```

Open `http://localhost:5173`

## Routes

| Route | Description |
|-------|-------------|
| `/leads` | Leads list with search & filter |
| `/leads/new` | Create a new lead |
| `/leads/:id/edit` | Edit an existing lead |

## Status Transitions

- `NEW` → `CONTACTED`, `LOST`
- `CONTACTED` → `QUALIFIED`, `LOST`
- `QUALIFIED` → `CONVERTED`, `LOST`
- `CONVERTED` / `LOST` — final states (no further actions)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run api` | Start json-server on port 3000 |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
