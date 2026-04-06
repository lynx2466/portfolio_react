import { Link } from 'react-router-dom';

const ProjectCard = ({ title, description, path, icon }) => {
  return (
    <Link
      to={path}
      className="group block p-6 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-fade-up"
    >
      <div className="flex flex-col items-center text-center">
        <div className="w-16 h-16 mb-4 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl shadow-lg group-hover:animate-glow transition-shadow">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          {description}
        </p>
      </div>
    </Link>
  );
};

export default ProjectCard;
