export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

// Get the backend server URL (without /api)
export const BACKEND_URL = API_BASE_URL.replace(/\/api\/?$/, '');

// Helper function to get full image URL
export const getFullImageUrl = (relativePath: string | undefined): string | undefined => {
  if (!relativePath) return undefined;
  // If already an absolute URL, return as is
  if (relativePath.startsWith('http://') || relativePath.startsWith('https://')) {
    return relativePath;
  }
  // Prepend backend URL
  return `${BACKEND_URL}${relativePath.startsWith('/') ? '' : '/'}${relativePath}`;
};
