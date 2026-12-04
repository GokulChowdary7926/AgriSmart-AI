/**
 * Normalizes VITE_API_URL for REST requests, Socket.IO connections, and health checks.
 * Supports full URLs with or without a trailing `/api` path (e.g. Render's RENDER_EXTERNAL_URL).
 */
export function getApiBaseUrl() {
  const raw = import.meta.env.VITE_API_URL?.trim();
  if (!raw) return '/api';
  const normalized = raw.replace(/\/+$/, '');
  return normalized.endsWith('/api') ? normalized : `${normalized}/api`;
}

export function getSocketBaseUrl() {
  const raw = import.meta.env.VITE_API_URL?.trim();
  if (!raw) return 'http://localhost:5001';
  return raw.replace(/\/+$/, '').replace(/\/api$/, '');
}

export function getHealthCheckUrl() {
  const raw = import.meta.env.VITE_API_URL?.trim();
  if (!raw) return '/api/health';
  return `${getApiBaseUrl()}/health`;
}
