import { useTheme } from '../context/ThemeContext';

export default function ThemeDemo() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 fade-in">
      <h1 className="text-xl font-medium mb-4">Theme Demo</h1>
      <p className="text-sm text-neutral-500 mb-8 text-center max-w-xs">
        Toggle between light and dark mode to see the theme change across the entire application.
      </p>
      
      <button
        onClick={toggleTheme}
        className="px-8 py-3 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-sm font-medium hover:opacity-80 transition-opacity mb-12"
      >
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
      
      <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
        <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800">
          <div className="w-8 h-8 rounded-lg bg-neutral-900 dark:bg-white mb-2"></div>
          <p className="text-xs text-neutral-500">Primary</p>
        </div>
        <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800">
          <div className="w-8 h-8 rounded-lg bg-neutral-500 mb-2"></div>
          <p className="text-xs text-neutral-500">Secondary</p>
        </div>
        <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800">
          <div className="w-8 h-8 rounded-lg bg-neutral-200 dark:bg-neutral-800 mb-2"></div>
          <p className="text-xs text-neutral-500">Surface</p>
        </div>
        <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800">
          <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-neutral-900 mb-2"></div>
          <p className="text-xs text-neutral-500">Background</p>
        </div>
      </div>
    </div>
  );
}
