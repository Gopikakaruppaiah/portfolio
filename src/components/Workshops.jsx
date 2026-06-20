import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import { FaCalendarAlt } from 'react-icons/fa';

const Workshops = () => {
  return (
    <Section name="workshops" title="Workshops Attended" className="bg-card">
      <div className="mt-8 space-y-6 max-w-4xl mx-auto">
        {portfolioData.workshops.map((workshop, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass p-6 rounded-xl border border-primary/10 hover:border-primary/30 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div>
              <h3 className="text-xl font-bold text-textMain mb-1">{workshop.title}</h3>
              <p className="text-textMuted">{workshop.institution}</p>
            </div>
            <div className="flex items-center gap-2 text-primary font-mono bg-primary/10 px-4 py-2 rounded-full w-max">
              <FaCalendarAlt />
              <span>{workshop.year}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Workshops;
