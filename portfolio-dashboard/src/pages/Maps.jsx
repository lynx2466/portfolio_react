import { useState } from 'react';

const Maps = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentLocation, setCurrentLocation] = useState('New York, USA');

  const locations = [
    { name: 'New York', query: 'New York, USA' },
    { name: 'London', query: 'London, UK' },
    { name: 'Tokyo', query: 'Tokyo, Japan' },
    { name: 'Paris', query: 'Paris, France' },
    { name: 'Sydney', query: 'Sydney, Australia' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setCurrentLocation(searchQuery);
    }
  };

  const handleQuickLocation = (query) => {
    setCurrentLocation(query);
    setSearchQuery(query);
  };

  // Generate embed URL based on location
  const getEmbedUrl = (location) => {
    const encodedLocation = encodeURIComponent(location);
    return `https://maps.google.com/maps?q=${encodedLocation}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Google Maps
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Search and explore locations around the world
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 animate-fade-up mb-6">
          <form onSubmit={handleSearch} className="flex gap-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter a location..."
              className="flex-1 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
            />
            <button
              type="submit"
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Search
            </button>
          </form>

          {/* Quick Locations */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400 py-2">Quick access:</span>
            {locations.map((loc) => (
              <button
                key={loc.name}
                onClick={() => handleQuickLocation(loc.query)}
                className="px-4 py-2 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm font-medium hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-all duration-300 hover:scale-105"
              >
                📍 {loc.name}
              </button>
            ))}
          </div>
        </div>

        {/* Map Container */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden animate-fade-up">
          {/* Location Header */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="font-semibold text-gray-800 dark:text-white">{currentLocation}</span>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(currentLocation)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 transition-all duration-300 hover:scale-105"
            >
              Open in Google Maps →
            </a>
          </div>

          {/* Embedded Map */}
          <div className="relative w-full h-[500px] bg-gray-100 dark:bg-gray-900">
            <iframe
              src={getEmbedUrl(currentLocation)}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
              title="Google Maps Embed"
            />
            
            {/* Overlay Marker Animation */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="relative">
                <div className="w-4 h-4 bg-red-500 rounded-full animate-ping absolute"></div>
                <div className="w-4 h-4 bg-red-500 rounded-full relative border-2 border-white shadow-lg"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {[
            { icon: '🗺️', title: 'Interactive Map', desc: 'Pan, zoom, and explore any location' },
            { icon: '🔍', title: 'Search Anywhere', desc: 'Find cities, landmarks, and addresses' },
            { icon: '📍', title: 'Quick Access', desc: 'One-click navigation to popular cities' },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 animate-fade-up hover:scale-105 transition-transform duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Maps;
