import { useState } from 'react';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Using Open-Meteo API (free, no API key required)
  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError('');
    
    try {
      // First, geocode the city name to get coordinates
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`
      );
      
      if (!geoResponse.ok) throw new Error('City not found');
      
      const geoData = await geoResponse.json();
      
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found. Please try another name.');
      }
      
      const { latitude, longitude, name, country } = geoData.results[0];
      
      // Fetch weather data using coordinates
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=temperature_2m,relative_humidity_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`
      );
      
      if (!weatherResponse.ok) throw new Error('Failed to fetch weather data');
      
      const weatherData = await weatherResponse.json();
      
      setWeather({
        city: name,
        country: country,
        current: weatherData.current_weather,
        daily: weatherData.daily,
        hourly: weatherData.hourly,
      });
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city);
    }
  };

  const getWeatherIcon = (code) => {
    // WMO Weather interpretation codes
    if (code <= 3) return { icon: '☀️', desc: 'Clear sky' };
    if (code <= 48) return { icon: '🌫️', desc: 'Foggy' };
    if (code <= 67) return { icon: '🌧️', desc: 'Rainy' };
    if (code <= 77) return { icon: '❄️', desc: 'Snow' };
    if (code <= 82) return { icon: '🌧️', desc: 'Heavy rain' };
    if (code <= 99) return { icon: '⛈️', desc: 'Thunderstorm' };
    return { icon: '🌤️', desc: 'Partly cloudy' };
  };

  const quickCities = ['London', 'Tokyo', 'New York', 'Paris', 'Sydney'];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Weather App
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Get real-time weather information for any city
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 animate-fade-up mb-6">
          <form onSubmit={handleSubmit} className="flex gap-4">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name..."
              className="flex-1 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
            />
            <button
              type="submit"
              disabled={loading || !city.trim()}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Loading...
                </span>
              ) : (
                'Search'
              )}
            </button>
          </form>

          {/* Quick Cities */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400 py-2">Try:</span>
            {quickCities.map((c) => (
              <button
                key={c}
                onClick={() => {
                  setCity(c);
                  fetchWeather(c);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm font-medium hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-all duration-300 hover:scale-105"
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 dark:bg-red-900/30 border border-red-500 rounded-2xl p-6 text-center animate-fade-in mb-6">
            <p className="text-red-700 dark:text-red-400 font-medium">{error}</p>
          </div>
        )}

        {/* Weather Display */}
        {weather && (
          <div className="space-y-6">
            {/* Main Weather Card */}
            <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl shadow-lg p-8 text-white animate-fade-up">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold">{weather.city}</h2>
                  <p className="text-white/80">{weather.country}</p>
                </div>
                <div className="text-right">
                  <div className="text-6xl font-bold">{Math.round(weather.current.temperature)}°C</div>
                  <p className="text-white/80">Current Temperature</p>
                </div>
              </div>
              
              <div className="mt-6 flex items-center gap-4">
                <div className="text-5xl">
                  {getWeatherIcon(weather.current.weathercode).icon}
                </div>
                <div>
                  <p className="text-xl font-semibold">{getWeatherIcon(weather.current.weathercode).desc}</p>
                  <p className="text-white/80">Wind: {weather.current.windspeed} km/h</p>
                </div>
              </div>
            </div>

            {/* Weather Details Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Max Temp', value: `${Math.round(weather.daily.temperature_2m_max[0])}°C`, icon: '🌡️' },
                { label: 'Min Temp', value: `${Math.round(weather.daily.temperature_2m_min[0])}°C`, icon: '❄️' },
                { label: 'Wind Speed', value: `${weather.current.windspeed} km/h`, icon: '💨' },
                { label: 'Wind Direction', value: `${weather.current.winddirection}°`, icon: '🧭' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 animate-fade-up hover:scale-105 transition-transform duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{item.label}</p>
                  <p className="text-2xl font-bold text-gray-800 dark:text-white">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Sunrise/Sunset */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 animate-fade-up">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Sun Schedule</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-orange-100 dark:bg-orange-900/20">
                  <div className="text-4xl">🌅</div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Sunrise</p>
                    <p className="text-lg font-semibold text-gray-800 dark:text-white">
                      {new Date(weather.daily.sunrise[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-indigo-100 dark:bg-indigo-900/20">
                  <div className="text-4xl">🌇</div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Sunset</p>
                    <p className="text-lg font-semibold text-gray-800 dark:text-white">
                      {new Date(weather.daily.sunset[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!weather && !error && !loading && (
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-12 border border-gray-200 dark:border-gray-700 animate-fade-up text-center">
            <div className="text-6xl mb-4">🌤️</div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Check the Weather</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Enter a city name above or click on a quick access button to get started
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
