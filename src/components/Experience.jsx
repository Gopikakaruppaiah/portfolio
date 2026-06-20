import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import { FaBriefcase, FaCheckCircle } from 'react-icons/fa';

const Experience = () => {
  return (
    <Section name="experience" title="Professional Experience" className="bg-card">
      <div className="mt-8 max-w-4xl mx-auto">
        {portfolioData.internships.map((internship, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass p-8 rounded-2xl border border-primary/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <FaBriefcase size={150} />
            </div>
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-6">
                <div>
                  <h3 className="text-3xl font-bold text-textMain mb-2">{internship.role}</h3>
                  <h4 className="text-xl text-primary font-medium">{internship.company}</h4>
                </div>
                <div className="mt-4 md:mt-0 px-4 py-2 bg-primary/10 rounded-full inline-block">
                  <span className="text-secondary font-mono">{internship.duration}</span>
                </div>
              </div>
              
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                {internship.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-textMuted">
                    <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
