import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, CloudRain, Thermometer, Droplets, Wind as WindIcon } from 'lucide-react';
import AqiGauge from './AqiGauge';
import StatusBadge from './StatusBadge';
import HealthRecommendations from './HealthRecommendations';
import { fetchAqiByGeo, fetchPollutants, fetchWeather, fetchAnalysis } from '../services/api';

export default function CityDashboard({ city, onClose }) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [weather, setWeather] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) return;
    setLoading(true);
    setError(null);

    Promise.all([
      fetchAqiByGeo(city.lat, city.lon).catch(() => null),
      fetchPollutants(city.lat, city.lon).catch(() => null),
      fetchWeather(city.lat, city.lon).catch(() => null),
    ]).then(([aqiData, pollData, weatherData]) => {
      const aqi = aqiData?.aqi || 0;
      const pm25 = pollData?.components?.pm2_5 || aqiData?.iaqi?.pm25?.v || 0;
      const pm10 = pollData?.components?.pm10 || aqiData?.iaqi?.pm10?.v || 0;

      setData({ aqi, pm25, pm10, raw: aqiData, pollutants: pollData });
      setWeather(weatherData);

      // Fetch backend analysis
      const humidity = weatherData?.main?.humidity || 50;
      const windSpeed = weatherData?.wind?.speed || 5;
      fetchAnalysis({
        city: city.name, state: city.state,
        lat: city.lat, lon: city.lon,
        aqi, pm25, pm10, humidity, wind_speed: windSpeed,
      }).then(setAnalysis);

      setLoading(false);
    }).catch(err => {
      setError('Failed to fetch data');
      setLoading(false);
    });
  }, [city]);

  return (
    <AnimatePresence>
      {city && (
        <motion.div
          initial={{ x: 420, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 420, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed top-0 right-0 h-full w-[400px] z-40 glass-strong overflow-y-auto"
          style={{ borderLeft: '1px solid rgba(255,255,255,0.08)' }}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 p-5 pb-4" style={{ background: 'rgba(10,10,30,0.9)', backdropFilter: 'blur(20px)' }}>
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">{city.name}</h2>
                <p className="text-sm text-gray-400 mt-0.5">{city.state}, India</p>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 gap-3">
              <Loader2 size={28} className="animate-spin text-indigo-400" />
              <span className="text-sm text-gray-500">Fetching air quality data...</span>
            </div>
          ) : error ? (
            <div className="p-5 text-center text-red-400">{error}</div>
          ) : (
            <div className="p-5 pt-2 space-y-6">
              {/* Status Badge */}
              {data && <div className="flex justify-center"><StatusBadge value={data.aqi} /></div>}

              {/* Gauges */}
              {data && (
                <div className="flex justify-around">
                  <AqiGauge value={data.aqi} label="AQI" max={500} size={110} />
                  <AqiGauge value={data.pm25} label="PM2.5" max={250} size={110} />
                  <AqiGauge value={data.pm10} label="PM10" max={400} size={110} />
                </div>
              )}

              {/* Weather Strip */}
              {weather && (
                <div className="grid grid-cols-3 gap-2">
                  <div className="flex flex-col items-center p-3 rounded-xl bg-white/5">
                    <Thermometer size={14} className="text-orange-400 mb-1" />
                    <span className="text-sm font-semibold text-white">{Math.round(weather.main?.temp || 0)}°C</span>
                    <span className="text-[10px] text-gray-500">Temp</span>
                  </div>
                  <div className="flex flex-col items-center p-3 rounded-xl bg-white/5">
                    <Droplets size={14} className="text-blue-400 mb-1" />
                    <span className="text-sm font-semibold text-white">{weather.main?.humidity || 0}%</span>
                    <span className="text-[10px] text-gray-500">Humidity</span>
                  </div>
                  <div className="flex flex-col items-center p-3 rounded-xl bg-white/5">
                    <WindIcon size={14} className="text-teal-400 mb-1" />
                    <span className="text-sm font-semibold text-white">{weather.wind?.speed || 0} m/s</span>
                    <span className="text-[10px] text-gray-500">Wind</span>
                  </div>
                </div>
              )}

              {/* Health Recommendations */}
              {data && <HealthRecommendations aqi={data.aqi} />}

              {/* Why is it high? */}
              {analysis && analysis.geoclimate_explanation && (
                <div>
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                    Why is it high?
                  </h3>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-sm text-gray-300 leading-relaxed">{analysis.geoclimate_explanation}</p>
                  </div>
                </div>
              )}

              {/* Backend Analysis */}
              {analysis && analysis.health_advice && (
                <div>
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                    Expert Analysis
                  </h3>
                  <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                    <p className="text-sm text-gray-300 leading-relaxed">{analysis.health_advice}</p>
                  </div>
                </div>
              )}

              {/* Policies */}
              {analysis?.policies?.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                    Active Policies
                  </h3>
                  <div className="space-y-2">
                    {analysis.policies.map((p, i) => (
                      <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300">
                        {p}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
