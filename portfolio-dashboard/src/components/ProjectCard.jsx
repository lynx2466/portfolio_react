import { Link } from 'react-router-dom';

export default function ProjectCard({ title, path, icon }) {
  return (
    <Link
      to={path}
      className="group block p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-all duration-300 fade-up"
    >
      <div className="w-10 h-10 rounded-lg bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-sm font-medium tracking-tight">{title}</h3>
    </Link>
  );
}
