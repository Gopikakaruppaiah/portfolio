import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import { FaGithub, FaExternalLinkAlt, FaFolder } from 'react-icons/fa';

const Projects = () => {
  return (
    <Section name="projects" title="Featured Projects" className="bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        {portfolioData.projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`glass p-8 rounded-2xl border ${project.featured ? 'border-primary/50 shadow-primary/20' : 'border-white/5'} hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full`}
          >
            <div className="flex justify-between items-center mb-6">
              <FaFolder className="text-4xl text-primary" />
              <div className="flex gap-4">
                <a href="#!" className="text-textMuted hover:text-primary transition-colors text-xl">
                  <FaGithub />
                </a>
                <a href="#!" className="text-textMuted hover:text-primary transition-colors text-xl">
                  <FaExternalLinkAlt />
                </a>
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-textMain mb-3 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            
            <p className="text-textMuted mb-6 flex-grow">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-3 mt-auto pt-4 border-t border-white/10">
              {project.tech.split(',').map((tech, idx) => (
                <span key={idx} className="text-sm text-secondary font-mono">
                  {tech.trim()}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
