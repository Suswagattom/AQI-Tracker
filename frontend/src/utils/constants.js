// API Configuration — all keys from environment variables
export const WAQI_TOKEN = import.meta.env.VITE_WAQI_TOKEN;
export const OWM_API_KEY = import.meta.env.VITE_OWM_API_KEY;

export const WAQI_BASE_URL = 'https://api.waqi.info';
export const OWM_BASE_URL = 'https://api.openweathermap.org/data/2.5';
export const BACKEND_URL = import.meta.env.PROD ? '/api' : '/api';

// OpenFreeMap — no API key required
export const MAP_STYLE_DARK = 'https://tiles.openfreemap.org/styles/liberty';
export const MAP_STYLE_LIGHT = 'https://tiles.openfreemap.org/styles/positron';

// Globe initial view centered on India
export const INITIAL_CENTER = [78.9629, 22.5937]; // India center
export const INITIAL_ZOOM = 1.0;

// AQI Breakpoint Constants
export const AQI_BREAKPOINTS = {
  GOOD: { min: 0, max: 50 },
  MODERATE: { min: 51, max: 100 },
  UNHEALTHY_SENSITIVE: { min: 101, max: 150 },
  UNHEALTHY: { min: 151, max: 200 },
  VERY_UNHEALTHY: { min: 201, max: 300 },
  HAZARDOUS: { min: 301, max: 500 },
};

// Map fly-to animation settings
export const FLY_TO_OPTIONS = {
  zoom: 10,
  speed: 1.2,
  curve: 1.42,
  essential: true,
};
