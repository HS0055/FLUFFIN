import axios from 'axios';

const BACKEND = process.env.REACT_APP_BACKEND_URL;

// Global axios instance for API calls
export const api = axios.create({
  baseURL: `${BACKEND}/api`,
  withCredentials: true,
});

// Always attach bearer token if present (fallback to cookie auth)
api.interceptors.request.use((config) => {
  const t = localStorage.getItem('fluffin_token');
  if (t) config.headers.Authorization = `Bearer ${t}`;
  return config;
});

export const formatApiError = (detail) => {
  if (detail == null) return 'Something went wrong. Please try again.';
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail))
    return detail.map((e) => (e && typeof e.msg === 'string' ? e.msg : JSON.stringify(e))).filter(Boolean).join(' ');
  if (detail && typeof detail.msg === 'string') return detail.msg;
  return String(detail);
};
