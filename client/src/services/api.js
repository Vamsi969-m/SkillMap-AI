import axios from "axios";

// Vercel injects this at build-time.
// Set VITE_API_URL in Vercel environment variables, e.g.:
// https://skillmap-ai-backend.onrender.com
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
});

export default api;

