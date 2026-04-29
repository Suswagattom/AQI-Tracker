# AQI Globe Tracker

A high-performance, visually stunning AQI Tracking Platform with a 3D Globe, Indian City Search, and AI-driven environmental analysis.

## Features

- **3D Globe Visualization**: MapLibre GL JS globe projection with atmospheric fog and country-level choropleth shading based on AQI data.
- **Glassmorphism Search**: Instant autocomplete search across 243 major Indian cities.
- **City Dashboard**: Slide-in panel with animated SVG gauges, weather stats, and AQI status.
- **AI-Driven Analysis Backend**: Python FastAPI backend generating health recommendations, geoclimate explanations, and active policy lookups based on real-time data.
- **Free APIs**: Powered by World Air Quality Index (WAQI) and OpenWeatherMap APIs, with OpenFreeMap for map tiles (no API keys required for mapping).

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS v4, Framer Motion, MapLibre GL JS
- **Backend**: Python, FastAPI, Uvicorn, Pydantic
- **Deployment**: Configured for Vercel Monorepo deployment

## Local Development Setup

### 1. Configure Environment Variables
Create a `.env` file in the `frontend` directory with your API keys:
```
VITE_WAQI_TOKEN=your_waqi_api_token
VITE_OWM_API_KEY=your_openweathermap_api_key
```

### 2. Start the Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

### 3. Start the Frontend (React + Vite)
In a new terminal:
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173` to view the app!
