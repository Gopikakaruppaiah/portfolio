import React, { useState, useEffect } from 'react';
import Section from './Section';
import { motion, useInView } from 'framer-motion';
import { portfolioData } from '../data';

const Counter = ({ value, label }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // 2 seconds
      const increment = value / (duration / 16); // 60fps
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [value, isInView]);

  return (
    <div ref={ref} className="glass p-8 rounded-2xl flex flex-col items-center justify-center text-center border border-primary/20 hover:border-primary/50 transition-colors shadow-lg shadow-primary/5">
      <h3 className="text-5xl font-bold text-primary mb-2">
        {count}+
      </h3>
      <p className="text-textMuted font-medium">{label}</p>
    </div>
  );
};

const Achievements = () => {
  return (
    <Section name="achievements" title="Achievements" className="bg-background">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
        {portfolioData.achievements.map((ach, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Counter value={ach.value} label={ach.label} />
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Achievements;
