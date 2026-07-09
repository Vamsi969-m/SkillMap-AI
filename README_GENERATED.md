# Roadmap Generator (React + Node + Gemini)

A full-stack **Roadmap Generator** that takes user inputs from a React UI, sends them to a Node/Express backend, and uses **Gemini** (server-side) to generate a learning roadmap.

## What’s included

- **Client** (`client/`)
  - React + Vite app
  - Form to collect roadmap inputs
  - Components for displaying results (cards, milestones, resources, YouTube links)
- **Server** (`server/`)
  - Express API that exposes roadmap generation endpoints
  - Gemini integration via `server/services/geminiService.js`
- **Prompts** (`prompts/`)
  - Prompt template(s) for the Gemini call (e.g. `prompts/roadmapPrompt.js`)

## Prerequisites

- Node.js installed
- A Gemini API key (used by the backend; typically via environment variables)

## Setup & Run

### 1) Start the backend

```bash
cd server
npm install
npm start
```

Server runs on:
- `http://localhost:5000`

### 2) Start the frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs on the Vite dev server (default is typically `http://localhost:5173`).

## API

Backend mounts roadmap routes at:

- `/api/roadmap`

(Actual route names are defined in `server/routes/roadmapRoutes.js` and implemented in `server/controllers/roadmapController.js`.)

## Configuration notes

- If the frontend cannot call the backend, verify the API base URL in:
  - `client/src/services/api.js`
- Gemini credentials/config are handled by the server (see `server/services/geminiService.js`).

## Project structure

```text
.
├─ client/
│  ├─ src/
│  ├─ package.json
│  └─ vite.config.js
├─ server/
│  ├─ server.js
│  ├─ routes/
│  ├─ controllers/
│  └─ services/
└─ prompts/
   └─ roadmapPrompt.js
```

## Scripts

### Client

- `npm run dev` — start Vite dev server
- `npm run build` — build production assets
- `npm run preview` — preview the production build

### Server

- `npm start` — run backend
- `npm run dev` — run backend with nodemon (if used)

## License

Add your preferred license text here.

