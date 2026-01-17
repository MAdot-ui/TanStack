// Get BASE_API_URL, defaulting to the external API server
const getBaseApiUrl = () => {
  const envUrl = process.env.BASE_API_URL || import.meta.env.BASE_API_URL;
  // If it points to localhost:5173 (Vite dev server), use the external API server instead
  if (envUrl && envUrl.includes('localhost:5173')) {
    return 'http://localhost:3001';
  }
  // Remove trailing /api if present
  if (envUrl) {
    return envUrl.replace(/\/api$/, '');
  }
  return 'http://localhost:3001';
};

// Get BASE_PICTURES_URL, defaulting to the external API server
const getBasePicturesUrl = () => {
  const envUrl = process.env.PUBLIC_BASE_PICTURES_URL || import.meta.env.PUBLIC_BASE_PICTURES_URL;
  // If it points to localhost:5173 (Vite dev server), use the external API server instead
  if (envUrl && envUrl.includes('localhost:5173')) {
    return 'http://localhost:3001';
  }
  return envUrl || 'http://localhost:3001';
};

export const ENV = {
  BASE_API_URL: getBaseApiUrl(),
  BASE_PICTURES_URL: getBasePicturesUrl(),
};
