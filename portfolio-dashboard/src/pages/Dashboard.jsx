import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    title: 'Login Page',
    description: 'Email & password authentication with validation',
    path: '/login',
    icon: '🔐'
  },
  {
    title: 'Registration Page',
    description: 'User registration with form validation',
    path: '/register',
    icon: '📝'
  },
  {
    title: 'Stopwatch',
    description: 'Start, stop, and reset functionality',
    path: '/stopwatch',
    icon: '⏱️'
  },
  {
    title: 'Counter',
    description: 'Increment, decrement, and reset counter',
    path: '/counter',
    icon: '🔢'
  },
  {
    title: 'Palindrome Checker',
    description: 'Check if text is a palindrome',
    path: '/palindrome',
    icon: '🔄'
  },
  {
    title: 'Armstrong Checker',
    description: 'Verify Armstrong numbers',
    path: '/armstrong',
    icon: '🔍'
  },
  {
    title: 'Calculator',
    description: 'Full-featured basic calculator',
    path: '/calculator',
    icon: '🧮'
  },
  {
    title: 'Theme Demo',
    description: 'Light/Dark theme toggle demonstration',
    path: '/theme',
    icon: '🎨'
  },
  {
    title: 'Google Maps',
    description: 'Interactive map with location search',
    path: '/maps',
    icon: '🗺️'
  },
  {
    title: 'Weather API',
    description: 'Real-time weather information',
    path: '/weather',
    icon: '🌤️'
  }
];

const Dashboard = () => {
  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Project Dashboard
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore my collection of interactive React projects. Click on any card to view the project.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div 
              key={project.path} 
              style={{ animationDelay: `${index * 0.1}s` }}
              className="animate-fade-up"
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
