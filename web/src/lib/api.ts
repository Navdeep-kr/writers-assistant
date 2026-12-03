import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api',
  timeout: 45000, // Accommodates cold-start wakeups on cloud free tiers
  headers: {
    'Content-Type': 'application/json',
  },
});

let didWarmUp = false;

/**
 * Silently pings /api/health once per browser session so cloud hosts (Render)
 * wake up before the user triggers an AI request.
 */
export const wakeUpBackend = () => {
  if (typeof window === 'undefined' || didWarmUp) return;
  didWarmUp = true;
  api.get('/health', { timeout: 15000 }).catch(() => {
    // Non-blocking background warmup; failures are ignored intentionally
  });
};

// Automatically inject Authorization header if auth token exists in localStorage
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('writing_assistant_auth_token');
    if (token && !config.headers['Authorization']) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;

