/**
 * Storage Utility Functions
 * Handles localStorage operations with encryption for sensitive data
 */

const STORAGE_KEYS = {
  ACCESS_TOKEN: 'fulltrading_access_token',
  USER_ID: 'fulltrading_user_id',
  USER_NAME: 'fulltrading_user_name',
  USER_EMAIL: 'fulltrading_user_email',
  SESSION_DATA: 'fulltrading_session',
  API_KEY: 'fulltrading_api_key',
} as const;

/**
 * Simple encryption/decryption (Base64 encoding for now)
 * TODO: Implement proper encryption in Phase 2 with backend
 */
const encrypt = (data: string): string => {
  return btoa(data);
};

const decrypt = (data: string): string => {
  try {
    return atob(data);
  } catch (error) {
    console.error('Decryption failed:', error);
    return '';
  }
};

/**
 * Save access token to localStorage (encrypted)
 */
export const saveAccessToken = (token: string): void => {
  try {
    const encrypted = encrypt(token);
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, encrypted);
  } catch (error) {
    console.error('Failed to save access token:', error);
  }
};

/**
 * Get access token from localStorage (decrypted)
 */
export const getAccessToken = (): string | null => {
  try {
    const encrypted = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    if (!encrypted) return null;
    return decrypt(encrypted);
  } catch (error) {
    console.error('Failed to get access token:', error);
    return null;
  }
};

/**
 * Remove access token from localStorage
 */
export const removeAccessToken = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  } catch (error) {
    console.error('Failed to remove access token:', error);
  }
};

/**
 * Save session data to localStorage
 */
export const saveSessionData = (data: Record<string, any>): void => {
  try {
    const jsonString = JSON.stringify(data);
    const encrypted = encrypt(jsonString);
    localStorage.setItem(STORAGE_KEYS.SESSION_DATA, encrypted);
  } catch (error) {
    console.error('Failed to save session data:', error);
  }
};

/**
 * Get session data from localStorage
 */
export const getSessionData = (): Record<string, any> | null => {
  try {
    const encrypted = localStorage.getItem(STORAGE_KEYS.SESSION_DATA);
    if (!encrypted) return null;
    const decrypted = decrypt(encrypted);
    return JSON.parse(decrypted);
  } catch (error) {
    console.error('Failed to get session data:', error);
    return null;
  }
};

/**
 * Clear all session data
 */
export const clearSessionData = (): void => {
  try {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
  } catch (error) {
    console.error('Failed to clear session data:', error);
  }
};

/**
 * Save API key (encrypted)
 */
export const saveApiKey = (apiKey: string): void => {
  try {
    const encrypted = encrypt(apiKey);
    localStorage.setItem(STORAGE_KEYS.API_KEY, encrypted);
  } catch (error) {
    console.error('Failed to save API key:', error);
  }
};

/**
 * Get API key (decrypted)
 */
export const getApiKey = (): string | null => {
  try {
    const encrypted = localStorage.getItem(STORAGE_KEYS.API_KEY);
    if (!encrypted) return null;
    return decrypt(encrypted);
  } catch (error) {
    console.error('Failed to get API key:', error);
    return null;
  }
};

/**
 * Check if user is authenticated (has valid session)
 */
export const isAuthenticated = (): boolean => {
  const token = getAccessToken();
  const sessionData = getSessionData();
  return !!(token && sessionData);
};