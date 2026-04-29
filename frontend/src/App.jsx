import { useState, useEffect } from 'react';
import Globe from './components/Globe';
import SearchBar from './components/SearchBar';
import CityDashboard from './components/CityDashboard';
import { Sun, Moon, Map } from 'lucide-react';

export default function App() {
  const [selectedCity, setSelectedCity] = useState(null);
  const [theme, setTheme] = useState('dark');
  const [showOverlay, setShowOverlay] = useState(true);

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

  return (
    <div className="w-full h-full relative">
      <Globe 
        selectedCity={selectedCity} 
        onCitySelect={setSelectedCity} 
        theme={theme}
        showOverlay={showOverlay}
      />
      <SearchBar onCitySelect={setSelectedCity} />
      <CityDashboard city={selectedCity} onClose={() => setSelectedCity(null)} />

      {/* Toggles Panel */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3">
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

      {/* Branding */}
      <div className="fixed bottom-4 left-4 z-30">
        <span className="text-xs text-gray-500 font-mono">AQI Globe Tracker</span>
      </div>
    </div>
  );
}
