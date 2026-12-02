<div align="center">

![AQI Globe Tracker Banner](assets/banner.jpg)

# AQI Globe Tracker

**Real-time 3D interactive air quality globe pairing MapLibre GL JS & React with a FastAPI environmental intelligence engine across 243 Indian cities.**

[![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![MapLibre GL JS](https://img.shields.io/badge/MapLibre%20GL-3D%20Globe-396CB2?style=for-the-badge&logo=maplibre&logoColor=white)](https://maplibre.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Python-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Cities](https://img.shields.io/badge/Coverage-243%20Indian%20Cities-10B981?style=for-the-badge)](#-key-features)

</div>

---

## Key Features

- **Interactive 3D Globe Projection:** Powered by **MapLibre GL JS** and **OpenFreeMap** vector tiles with atmospheric fog and country/region-level choropleth AQI shading (zero map-tile API keys required).
- **Instant City Autocomplete (243 Indian Cities):** Glassmorphism search bar with rapid fly-to globe animations across major Indian cities and capitals.
- **Animated City Dashboard:** Slide-in telemetry panel with live SVG AQI gauges, weather metrics (humidity, wind speed), and color-coded severity tiers.
- **FastAPI Environmental Analysis Engine:** Modular Python backend (`health_engine.py`, `geoclimate.py`, `policy_lookup.py`) delivering tailored health advisories, geoclimate dispersion explanations, and state-level active climate policies.
- **Live Free-Tier Telemetry:** Streams real-time air quality and weather data via **WAQI** and **OpenWeatherMap** APIs.

---

## System Architecture

```mermaid
flowchart LR
    U["User (3D Globe UI - React + MapLibre GL)"] -->|"City Search / Click"| API1["WAQI & OpenWeatherMap APIs"]
    API1 -->|"Live AQI, Humidity, Wind"| U
    U -->|"POST /analyze"| BE["FastAPI Backend (Uvicorn + Pydantic)"]
    BE --> H["health_engine.py (Severity & Advisories)"]
    BE --> G["geoclimate.py (Dispersion & Weather Context)"]
    BE --> P["policy_lookup.py (State Climate Policies)"]
    H & G & P -->|"AnalyzeResponse JSON"| U
```

---

## API Endpoints

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| `GET` | `/health` | Service health check (`{"status": "ok", "service": "aqi-globe-tracker-api"}`) |
| `POST` | `/analyze` | Accepts `city`, `state`, `humidity`, `wind_speed`, and `aqi`; returns `severity`, `health_advice`, `geoclimate_explanation`, and `policies` |

---

## Local Development Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Suswagattom/AQI-Tracker.git
cd AQI-Tracker
```

### 2. Configure Frontend API Keys

Create `frontend/.env` (see `frontend/.env.example`):

```env
VITE_WAQI_TOKEN=your_waqi_api_token
VITE_OWM_API_KEY=your_openweathermap_api_key
```

### 3. Start the FastAPI Backend

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

### 4. Start the React + Vite Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Repository Structure

```text
AQI-Tracker/
├── assets/                   # Repository hero banner
├── backend/
│   ├── main.py               # FastAPI server (/health, /analyze)
│   ├── models.py             # Pydantic request/response schemas
│   ├── health_engine.py      # AQI severity & health recommendations
│   ├── geoclimate.py         # Weather/geoclimate dispersion analysis
│   ├── policy_lookup.py      # State-level active environmental policies
│   └── requirements.txt      # Backend Python dependencies
├── frontend/
│   ├── src/                  # React, Tailwind v4, Framer Motion, MapLibre GL JS
│   └── package.json          # Frontend Vite configuration
└── vercel.json               # Monorepo deployment configuration
```

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS v4, Framer Motion, MapLibre GL JS, OpenFreeMap |
| **Backend** | Python, FastAPI, Uvicorn, Pydantic |
| **Data Sources** | World Air Quality Index (WAQI) API, OpenWeatherMap API |

---

If you like this project, feel free to leave a **Star** or fork it to add more regions!
