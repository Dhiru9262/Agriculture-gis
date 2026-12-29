import axios from "axios";
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api", timeout: 10000 });
export const fetchAnalysis = crop => api.get(`/analysis?crop=${crop}`).then(r => r.data);
export const fetchHealth = () => api.get("/health").then(r => r.data);
