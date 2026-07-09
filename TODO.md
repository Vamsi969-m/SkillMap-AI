# TODO - SkillMap-AI Deployments (Vercel + Render)

- [x] Update frontend API client to use `import.meta.env.VITE_API_URL` instead of localhost.
- [x] Update backend to respect `process.env.PORT` (Render) and configure CORS.

- [ ] Deploy backend on Render with `GEMINI_API_KEY` and validate `/api/roadmap/generate` works.
- [ ] Deploy frontend on Vercel with `VITE_API_URL` pointing to the Render backend URL and validate end-to-end.
- [ ] Verify no cross-selection mistakes (Render -> server only, Vercel -> client only).

