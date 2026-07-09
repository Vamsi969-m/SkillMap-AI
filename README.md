# Project: Roadmap Generator (React + Node + Gemini)

## Overview
This project is a full-stack **Roadmap Generator**.

- **Frontend**: React + Vite
- **Backend**: Node.js/Express
- **AI Provider**: Gemini (through the server-side service)

Users can submit inputs via the UI and receive a generated roadmap response.

## Repository Structure
- `client/` — React frontend
- `server/` — Express backend
- `prompts/` — prompt templates used when calling Gemini

## Tech Stack
### Client
- React
- Vite
- (Likely) component-based UI: `ProjectCard`, `ResourceCard`, `YouTubeCard`, `RoadmapForm`

### Server
- Express
- Gemini integration via `server/services/geminiService.js`
- Routes/controllers under `server/routes/` and `server/controllers/`

## Setup & Run
### 1) Frontend
```bash
cd client
npm install
npm run dev
```

### 2) Backend
```bash
cd server
npm install
npm start
```

> If the frontend is not calling the backend successfully, verify the API base URL in:
- `client/src/services/api.js`

## Key Endpoints
Roadmap endpoints are defined in:
- `server/routes/roadmapRoutes.js`

Controller logic is in:
- `server/controllers/roadmapController.js`

## Prompting
The prompt template(s) live in:
- `prompts/roadmapPrompt.js`

The server uses this template when requesting the AI response.

## Notes / Customization
- Update Gemini configuration in the server (commonly via environment variables).
- Add/adjust prompt wording in `prompts/roadmapPrompt.js`.
- Ensure CORS (if needed) is configured in `server/server.js`.

## License
Add your license information here.

# SkillMap-AI
