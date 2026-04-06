import { useState } from 'react';

export default function Weather() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
      const geoData = await geoRes.json();
      
      if (!geoData.results || geoData.results.length === 0) {
        setError('City not found');
        setLoading(false);
        return;
      }
      
      const { latitude, longitude, name, country } = geoData.results[0];
      
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
      );
      const weatherData = await weatherRes.json();
      
      setWeather({
        name,
        country,
        temp: weatherData.current.temperature_2m,
        humidity: weatherData.current.relative_humidity_2m,
        windSpeed: weatherData.current.wind_speed_10m,
        condition: getWeatherCondition(weatherData.current.weather_code)
      });
    } catch (err) {
      setError('Failed to fetch weather');
    }
    
    setLoading(false);
  };

  const getWeatherCondition = (code) => {
    const conditions = {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Foggy',
      48: 'Depositing rime fog',
      51: 'Light drizzle',
      53: 'Moderate drizzle',
      55: 'Dense drizzle',
      61: 'Slight rain',
      63: 'Moderate rain',
      65: 'Heavy rain',
      71: 'Slight snow',
      73: 'Moderate snow',
      75: 'Heavy snow',
      95: 'Thunderstorm'
    };
    return conditions[code] || 'Unknown';
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 fade-in">
      <h1 className="text-xl font-medium mb-8">Weather</h1>
      
      <form onSubmit={fetchWeather} className="w-full max-w-sm mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city..."
            className="flex-1 px-4 py-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-transparent text-sm focus:border-neutral-400 dark:focus:border-neutral-600 transition-colors"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-sm font-medium hover:opacity-80 transition-opacity disabled:opacity-50"
          >
            {loading ? '...' : 'Search'}
          </button>
        </div>
      </form>
      
      {error && (
        <p className="text-sm text-red-500 mb-4">{error}</p>
      )}
      
      {weather && (
        <div className="w-full max-w-sm p-6 rounded-xl border border-neutral-200 dark:border-neutral-800">
          <div className="text-center mb-6">
            <h2 className="text-lg font-medium">{weather.name}</h2>
            <p className="text-xs text-neutral-500">{weather.country}</p>
          </div>
          
          <div className="text-center mb-6">
            <div className="text-5xl font-light tracking-tight mb-2">
              {Math.round(weather.temp)}°C
            </div>
            <p className="text-sm text-neutral-500">{weather.condition}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-100 dark:border-neutral-900">
            <div className="text-center">
              <p className="text-xs text-neutral-500 mb-1">Humidity</p>
              <p className="text-sm font-medium">{weather.humidity}%</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-neutral-500 mb-1">Wind</p>
              <p className="text-sm font-medium">{weather.windSpeed} km/h</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
