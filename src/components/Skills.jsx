import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import { FaCode, FaLaptopCode, FaServer, FaDatabase, FaBrain, FaUsers } from 'react-icons/fa';

const Skills = () => {
  const skillCategories = [
    { title: "Frontend Development", icon: <FaLaptopCode />, skills: portfolioData.skills.frontend },
    { title: "Backend Development", icon: <FaServer />, skills: portfolioData.skills.backend },
    { title: "Programming Languages", icon: <FaCode />, skills: portfolioData.skills.programming },
    { title: "Databases", icon: <FaDatabase />, skills: portfolioData.skills.database },
    { title: "Emerging Technologies", icon: <FaBrain />, skills: portfolioData.skills.emergingTech },
    { title: "Professional Skills", icon: <FaUsers />, skills: portfolioData.skills.professional },
  ];

  return (
    <Section name="skills" title="Skills & Expertise" className="bg-card">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass p-6 rounded-xl hover:-translate-y-2 transition-transform duration-300 border border-primary/5 hover:border-primary/30 group"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-primary/10 rounded-lg text-primary text-2xl group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-textMain">{category.title}</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 text-sm bg-background/50 text-textMuted rounded-full border border-white/5 hover:border-primary/40 hover:text-secondary transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
