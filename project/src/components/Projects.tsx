import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image: string;
  link: string;
}

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Inventory Management',
      description: 'Complete inventory tracking system with real-time updates',
      longDescription: 'A comprehensive inventory management system built with PHP and MySQL. Features include real-time stock tracking, automated reorder alerts, supplier management, and detailed reporting. The system helps businesses maintain optimal inventory levels and reduce costs.',
      technologies: ['HTML', 'CSS', 'PHP', 'JavaScript', 'MySQL'],
      image: 'https://media.istockphoto.com/id/1484852942/photo/smart-warehouse-inventory-management-system-concept.webp?a=1&b=1&s=612x612&w=0&k=20&c=0AdwccZASPFJm1I99lN3q9RHz8lNkPUxMOrbHWYfr88=',
      link: 'https://kings.roririsoft.com/',
    },
    {
      id: 2,
      title: 'Billing Software',
      description: 'Modern billing solution with invoice generation',
      longDescription: 'A full-stack billing application built with React and Node.js. Features include automated invoice generation, payment tracking, client management, and comprehensive financial reporting. Designed for small to medium businesses.',
      technologies: ['React', 'Tailwind CSS','TypeScript', 'Node.js', 'PostgreSQL'],
      image: 'https://images.pexels.com/photos/7821515/pexels-photo-7821515.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://sridevisnacks.vercel.app/',
    },
    {
      id: 3,
      title: 'Smart Canteen',
      description: 'Digital canteen management with order tracking',
      longDescription: 'A smart canteen system that digitizes food ordering and management. Students can browse menus, place orders, and track preparation status. Includes inventory management for canteen staff and analytics for better decision making.',
      technologies: ['React', 'Tailwind CSS','TypeScript', 'Node.js', 'PostgreSQL'],
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://canteen-app-alpha.vercel.app/',
    },
    {
      id: 4,
      title: 'Visitor QR',
      description: 'QR-based visitor management system',
      longDescription: 'A contactless visitor management system using QR codes. Visitors can register online, receive QR codes, and check-in seamlessly. Includes features for visitor tracking, security alerts, and comprehensive visitor analytics.',
      technologies: ['React', 'Tailwind CSS','TypeScript', 'Node.js', 'PostgreSQL'],
      image: 'https://images.pexels.com/photos/8566469/pexels-photo-8566469.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://visitor-registration-chi.vercel.app/',
    },
    {
      id: 5,
      title: 'Software Solution Website',
      description: 'Modern company website with service showcases',
      longDescription: 'A responsive company website showcasing software solutions and services. Features include service portfolios, client testimonials, contact forms, and a modern design that converts visitors into customers.',
      technologies: ['React', 'Tailwind CSS','JavaScript'],
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://rss-website-swart.vercel.app/',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.2 }
              }}
              className="backdrop-blur-lg bg-white/70 rounded-2xl overflow-hidden border border-gray-300/30 cursor-pointer group hover:outline hover:outline-sky-400 hover:outline-2 hover:outline-offset-2 transition-all duration-300 relative"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div
                  className="absolute top-3 right-3 bg-gray-200/50 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer hover:bg-gray-300/70"
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    window.open(project.link, '_blank', 'noopener,noreferrer');
                  }}
                  title="View Live Demo"
                >
                  <ExternalLink className="w-4 h-4 text-gray-900" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-cyan-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gradient-to-r from-purple-600/30 to-cyan-600/30 border border-purple-600/50 rounded-full text-xs text-purple-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>


        {/* Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/50 backdrop-blur-lg"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="backdrop-blur-lg bg-white/70 rounded-2xl p-8 max-w-2xl w-full border border-gray-300/30"
                onClick={(e: React.MouseEvent) => e.stopPropagation()}
              >
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-bold text-gray-900">{selectedProject.title}</h3>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 hover:bg-gray-300/10 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6 text-gray-600" />
                  </button>
                </div>

                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover rounded-xl mb-6"
                />

                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  {selectedProject.longDescription}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-gradient-to-r from-purple-600/30 to-cyan-600/30 border border-purple-600/70 rounded-full text-sm text-purple-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={() => window.open(selectedProject.link, '_blank', 'noopener,noreferrer')}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-full hover:from-purple-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Live Demo
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;

