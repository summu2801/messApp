// Try both possible IPs so app works on either WiFi (10.10.x or 192.168.x)
const API_BASES = [
  'http://192.168.85.50:5000/api',
  'http://10.10.226.116:5000/api',
];

const STORAGE_KEY = 'mess_api_base';

export function getApiBase() {
  return localStorage.getItem(STORAGE_KEY) || API_BASES[0];
}

export function setApiBase(url) {
  localStorage.setItem(STORAGE_KEY, url);
}

export async function findWorkingApiBase() {
  for (const base of API_BASES) {
    try {
      const r = await fetch(`${base.replace('/api', '')}/api`, { method: 'GET' });
      if (r.ok) return base;
    } catch (_) {}
  }
  return API_BASES[0];
}

export { API_BASES };
