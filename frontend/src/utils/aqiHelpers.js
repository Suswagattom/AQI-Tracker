// AQI breakpoints and color mapping
export const AQI_LEVELS = [
  { min: 0, max: 50, label: 'Good', color: '#22c55e', bg: 'rgba(34, 197, 94, 0.15)', emoji: '🟢' },
  { min: 51, max: 100, label: 'Moderate', color: '#eab308', bg: 'rgba(234, 179, 8, 0.15)', emoji: '🟡' },
  { min: 101, max: 150, label: 'Unhealthy for Sensitive Groups', color: '#f97316', bg: 'rgba(249, 115, 22, 0.15)', emoji: '🟠' },
  { min: 151, max: 200, label: 'Unhealthy', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)', emoji: '🔴' },
  { min: 201, max: 300, label: 'Very Unhealthy', color: '#a855f7', bg: 'rgba(168, 85, 247, 0.15)', emoji: '🟣' },
  { min: 301, max: 500, label: 'Hazardous', color: '#7f1d1d', bg: 'rgba(127, 29, 29, 0.25)', emoji: '🟤' },
];

export function getAqiLevel(value) {
  if (value == null || value < 0) return AQI_LEVELS[0];
  for (const level of AQI_LEVELS) {
    if (value <= level.max) return level;
  }
  return AQI_LEVELS[AQI_LEVELS.length - 1];
}

export function getAqiColor(value) {
  return getAqiLevel(value).color;
}

export function getAqiStatus(value) {
  return getAqiLevel(value).label;
}

// Convert PM2.5 value (µg/m³) to AQI
export function pm25ToAqi(pm25) {
  const breakpoints = [
    { cLow: 0, cHigh: 12.0, iLow: 0, iHigh: 50 },
    { cLow: 12.1, cHigh: 35.4, iLow: 51, iHigh: 100 },
    { cLow: 35.5, cHigh: 55.4, iLow: 101, iHigh: 150 },
    { cLow: 55.5, cHigh: 150.4, iLow: 151, iHigh: 200 },
    { cLow: 150.5, cHigh: 250.4, iLow: 201, iHigh: 300 },
    { cLow: 250.5, cHigh: 500.4, iLow: 301, iHigh: 500 },
  ];

  for (const bp of breakpoints) {
    if (pm25 <= bp.cHigh) {
      return Math.round(((bp.iHigh - bp.iLow) / (bp.cHigh - bp.cLow)) * (pm25 - bp.cLow) + bp.iLow);
    }
  }
  return 500;
}

// Choropleth color for country AQI
export function getCountryChoroplethColor(aqi) {
  if (aqi == null) return 'rgba(50, 50, 70, 0.3)';
  if (aqi <= 50) return 'rgba(34, 197, 94, 0.5)';
  if (aqi <= 100) return 'rgba(234, 179, 8, 0.5)';
  if (aqi <= 150) return 'rgba(249, 115, 22, 0.5)';
  if (aqi <= 200) return 'rgba(239, 68, 68, 0.5)';
  if (aqi <= 300) return 'rgba(168, 85, 247, 0.5)';
  return 'rgba(127, 29, 29, 0.6)';
}
