import axios from 'axios';
import { WAQI_BASE_URL, OWM_BASE_URL, BACKEND_URL, WAQI_TOKEN, OWM_API_KEY } from '../utils/constants';

export async function fetchCityAqi(cityName) {
  try {
    const res = await axios.get(`${WAQI_BASE_URL}/feed/${encodeURIComponent(cityName)}/`, {
      params: { token: WAQI_TOKEN },
    });
    if (res.data.status === 'ok') return res.data.data;
    throw new Error(res.data.data || 'Failed to fetch AQI');
  } catch (err) {
    console.error('WAQI fetch error:', err);
    throw err;
  }
}

export async function fetchAqiByGeo(lat, lon) {
  try {
    const res = await axios.get(`${WAQI_BASE_URL}/feed/geo:${lat};${lon}/`, {
      params: { token: WAQI_TOKEN },
    });
    if (res.data.status === 'ok') return res.data.data;
    throw new Error(res.data.data || 'Failed to fetch AQI');
  } catch (err) {
    console.error('WAQI geo fetch error:', err);
    throw err;
  }
}

export async function fetchPollutants(lat, lon) {
  try {
    const res = await axios.get(`${OWM_BASE_URL}/air_pollution`, {
      params: { lat, lon, appid: OWM_API_KEY },
    });
    return res.data.list?.[0] || null;
  } catch (err) {
    console.error('OWM pollution fetch error:', err);
    throw err;
  }
}

export async function fetchWeather(lat, lon) {
  try {
    const res = await axios.get(`${OWM_BASE_URL}/weather`, {
      params: { lat, lon, appid: OWM_API_KEY, units: 'metric' },
    });
    return res.data;
  } catch (err) {
    console.error('OWM weather fetch error:', err);
    throw err;
  }
}

export async function fetchAnalysis(data) {
  try {
    const res = await axios.post(`${BACKEND_URL}/analyze`, data);
    return res.data;
  } catch (err) {
    console.error('Backend analysis error:', err);
    return {
      health_advice: 'Unable to fetch analysis. Please ensure the backend server is running.',
      geoclimate_explanation: '',
      policies: [],
      severity: 'unknown',
    };
  }
}
