import { useState } from 'react';

export default function Maps() {
  const [query, setQuery] = useState('New York');
  const [mapQuery, setMapQuery] = useState('New York');

  const handleSearch = (e) => {
    e.preventDefault();
    setMapQuery(query);
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-12 fade-in">
      <h1 className="text-xl font-medium mb-8">Maps</h1>
      
      <form onSubmit={handleSearch} className="w-full max-w-md mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search location..."
            className="flex-1 px-4 py-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-transparent text-sm focus:border-neutral-400 dark:focus:border-neutral-600 transition-colors"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-sm font-medium hover:opacity-80 transition-opacity"
          >
            Search
          </button>
        </div>
      </form>
      
      <div className="w-full max-w-2xl aspect-video rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
        <iframe
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight="0"
          marginWidth="0"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
          title="Google Map"
          className="grayscale hover:grayscale-0 transition-all duration-500"
        ></iframe>
      </div>
      
      <p className="mt-4 text-xs text-neutral-500">
        Showing: {mapQuery}
      </p>
    </div>
  );
}
