import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface ProjectProps {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  link: string;
  onClick?: () => void;
}

const Project: React.FC<ProjectProps> = ({ id, title, description, technologies, image, link, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{
        scale: 1.05,
        y: -10,
        transition: { duration: 0.2 }
      }}
      className="backdrop-blur-lg bg-white/70 rounded-2xl overflow-hidden border border-gray-300/30 cursor-pointer group hover:outline hover:outline-sky-400 hover:outline-2 hover:outline-offset-2 transition-all duration-300 relative"
      onClick={onClick}
    >
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div
          className="absolute top-3 right-3 bg-gray-200/50 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer hover:bg-gray-300/70"
          onClick={(e) => {
            e.stopPropagation();
            window.open(link, '_blank', 'noopener,noreferrer');
          }}
          title="View Live Demo"
        >
          <ExternalLink className="w-4 h-4 text-gray-900" />
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-cyan-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 mb-4">{description}</p>

        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 border border-purple-600/30 rounded-full text-xs text-purple-800"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Project;
