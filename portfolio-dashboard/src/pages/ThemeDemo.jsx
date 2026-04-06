import { useTheme } from '../context/ThemeContext';

const ThemeDemo = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Theme Demo
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Experience the light and dark theme toggle
          </p>
        </div>

        {/* Theme Toggle Card */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 animate-fade-up mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                Current Theme: {isDark ? '🌙 Dark' : '☀️ Light'}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Click the button below to toggle between themes
              </p>
            </div>
            <button
              onClick={toggleTheme}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Toggle Theme
            </button>
          </div>
        </div>

        {/* Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Color Palette */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 animate-fade-up">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Color Palette</h3>
            <div className="space-y-3">
              <div className="h-12 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-medium">
                Indigo → Purple
              </div>
              <div className="h-12 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-medium">
                Purple → Pink
              </div>
              <div className="h-12 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white font-medium">
                Green → Emerald
              </div>
              <div className="h-12 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-center text-white font-medium">
                Red → Orange
              </div>
            </div>
          </div>

          {/* Typography */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Typography</h3>
            <div className="space-y-3">
              <p className="text-3xl font-bold text-gray-800 dark:text-white">Bold Heading</p>
              <p className="text-xl font-semibold text-gray-700 dark:text-gray-300">Semibold Text</p>
              <p className="text-base text-gray-600 dark:text-gray-400">Regular body text for content</p>
              <p className="text-sm text-gray-500 dark:text-gray-500">Small text for captions</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Buttons</h3>
            <div className="flex flex-wrap gap-3">
              <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium hover:opacity-90 transition-all hover:scale-105">
                Primary
              </button>
              <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium hover:opacity-90 transition-all hover:scale-105">
                Success
              </button>
              <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 text-white font-medium hover:opacity-90 transition-all hover:scale-105">
                Danger
              </button>
              <button className="px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-medium hover:opacity-90 transition-all hover:scale-105">
                Secondary
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Cards</h3>
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800">
                <p className="text-indigo-800 dark:text-indigo-300 font-medium">Info Card</p>
                <p className="text-sm text-indigo-600 dark:text-indigo-400">This is an informational message</p>
              </div>
              <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                <p className="text-green-800 dark:text-green-300 font-medium">Success Card</p>
                <p className="text-sm text-green-600 dark:text-green-400">Operation completed successfully</p>
              </div>
            </div>
          </div>
        </div>

        {/* Features List */}
        <div className="mt-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 animate-fade-up">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">Theme Features</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: '🎨', title: 'Gradient Backgrounds', desc: 'Beautiful color transitions' },
              { icon: '✨', title: 'Glass Morphism', desc: 'Frosted glass effects' },
              { icon: '🌈', title: 'Smooth Animations', desc: 'CSS transitions & keyframes' },
              { icon: '📱', title: 'Responsive Design', desc: 'Works on all devices' },
              { icon: '🔆', title: 'Auto Theme Detection', desc: 'Follows system preference' },
              { icon: '💾', title: 'Persistent Settings', desc: 'Saves your choice' },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 hover:scale-105"
              >
                <div className="text-3xl mb-2">{feature.icon}</div>
                <h4 className="font-semibold text-gray-800 dark:text-white">{feature.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeDemo;
