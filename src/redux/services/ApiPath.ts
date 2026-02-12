export const API_BASE_URL = 'https://localhost:3000/api/v1';
// export const API_BASE_URL = 'http://192.168.23.167:3000';

// Default fallback API URL (used when no base URL is set)
const DEFAULT = 'https://localhost:0000';

/**
 * Returns the full API base URL 
 * If the user provides a base URL (e.g. https://localhost:4000),
 * this function appends `/api/v1` automatically.
 */
export const getApiBaseUrl = (): string => {
  console.log('baseUrl', baseUrl);
  if (!baseUrl) return DEFAULT;
  
  const clean = baseUrl.trim().replace(/\/api\/v1\/?$/, '').replace(/\/$/, '');
  console.log('clean', clean);
  return `${clean}/api/v1`;
};

export const setApiBaseUrl = (url: string | null | undefined): void => {
  baseUrl = url?.trim() || null;
};

export const API_BASE_URL = DEFAULT;
export const API_BASE_URL_AUTH = 'https://rtf-auth.sandboxsecurity.ae/api/v1';
