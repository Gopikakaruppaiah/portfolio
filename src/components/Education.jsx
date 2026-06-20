import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import { FaGraduationCap } from 'react-icons/fa';

const Education = () => {
  return (
    <Section name="education" title="Education" className="bg-background">
      <div className="relative border-l-4 border-primary/30 ml-3 md:ml-6 mt-8">
        {portfolioData.education.map((edu, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="mb-10 ml-8 relative"
          >
            <div className="absolute -left-12 mt-1.5 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/40 ring-4 ring-background">
              <FaGraduationCap size={14} />
            </div>
            
            <div className="glass p-6 rounded-xl hover:bg-card/80 transition-colors border border-primary/10 hover:border-primary/30 shadow-lg group">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-textMain group-hover:text-primary transition-colors">{edu.degree}</h3>
                <span className="text-secondary font-mono text-sm px-3 py-1 bg-primary/10 rounded-full inline-block w-max mt-2 md:mt-0">
                  {edu.year}
                </span>
              </div>
              {edu.major && <h4 className="text-lg text-textMain mb-1">{edu.major}</h4>}
              <p className="text-textMuted mb-2">{edu.institution}</p>
              <p className="text-primary font-medium">{edu.score}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Education;
