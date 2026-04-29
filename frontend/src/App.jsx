import { useState, useEffect } from 'react';
import Globe from './components/Globe';
import SearchBar from './components/SearchBar';
import CityDashboard from './components/CityDashboard';
import { Sun, Moon, Map, Filter } from 'lucide-react';

export default function App() {
  const [selectedCity, setSelectedCity] = useState(null);
  const [theme, setTheme] = useState('dark');
  const [showOverlay, setShowOverlay] = useState(true);
  const [aqiFilter, setAqiFilter] = useState('All');

  // Apply theme class to body
  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const toggleOverlay = () => setShowOverlay(prev => !prev);

  const filterOptions = ['All', 'Good', 'Moderate', 'Unhealthy', 'Hazardous'];

  return (
    <div className="w-full h-full relative">
      <Globe 
        selectedCity={selectedCity} 
        onCitySelect={setSelectedCity} 
        theme={theme}
        showOverlay={showOverlay}
        aqiFilter={aqiFilter}
      />
      <SearchBar onCitySelect={setSelectedCity} />
      <CityDashboard city={selectedCity} onClose={() => setSelectedCity(null)} />

      {/* Toggles & Filters Panel */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col items-end gap-4">
        
        {/* AQI Filters (Horizontal Row) */}
        {showOverlay && (
          <div className="glass flex items-center gap-1 p-1.5 shadow-lg mb-2">
            <div className="px-2 text-gray-400">
              <Filter size={16} />
            </div>
            {filterOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setAqiFilter(opt)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  aqiFilter === opt 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {/* Global Controls */}
        <div className="flex gap-3">
          {/* Overlay Toggle */}
          <button 
            onClick={toggleOverlay}
            className="glass flex items-center justify-center p-3 hover:bg-white/10 transition-colors shadow-lg"
            title="Toggle Global AQI Overlay"
          >
            <Map size={20} className={showOverlay ? 'text-indigo-400' : 'text-gray-400'} />
          </button>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="glass flex items-center justify-center p-3 hover:bg-white/10 transition-colors shadow-lg"
            title="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun size={20} className="text-yellow-400" />
            ) : (
              <Moon size={20} className="text-indigo-600" />
            )}
          </button>
        </div>
      </div>

      {/* Branding */}
      <div className="fixed bottom-4 left-4 z-30">
        <span className="text-xs text-gray-500 font-mono">AQI Globe Tracker</span>
      </div>
    </div>
  );
}
