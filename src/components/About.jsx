import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCode, FaLaptopCode, FaAward } from 'react-icons/fa';

const About = () => {
return ( <Section
   id="about"
   name="about"
   title="About Me"
   className="bg-card"
 >
<motion.div
initial={{ opacity: 0, y: 50 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.6 }}
className="glass p-8 rounded-2xl border border-primary/10 shadow-lg"
> <h3 className="text-3xl font-bold text-textMain mb-6">
Computer Science Engineer & Full Stack Developer </h3>


    <p className="text-textMuted text-lg leading-relaxed mb-6">
      I am a passionate Computer Science Engineering student at
      <span className="text-primary font-semibold">
        {' '}Dr. N.G.P Institute of Technology
      </span>
      . I enjoy building modern web applications and exploring emerging
      technologies such as Artificial Intelligence, Machine Learning,
      Blockchain, and Cloud Computing.
    </p>

    <p className="text-textMuted text-lg leading-relaxed mb-8">
      My goal is to become a highly skilled Software Engineer capable of
      developing scalable, innovative, and impactful solutions. I enjoy
      solving real-world problems through technology and continuously
      improving my technical expertise.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

      <div className="glass p-6 rounded-xl border border-primary/10 text-center hover:scale-105 transition-all duration-300">
        <FaGraduationCap className="text-primary text-3xl mx-auto mb-3" />
        <h4 className="text-primary font-bold text-2xl">8.27</h4>
        <p className="text-textMuted">B.E CSE CGPA</p>
      </div>

      <div className="glass p-6 rounded-xl border border-primary/10 text-center hover:scale-105 transition-all duration-300">
        <FaAward className="text-primary text-3xl mx-auto mb-3" />
        <h4 className="text-primary font-bold text-2xl">8.75</h4>
        <p className="text-textMuted">Blockchain Honours</p>
      </div>

      <div className="glass p-6 rounded-xl border border-primary/10 text-center hover:scale-105 transition-all duration-300">
        <FaCode className="text-primary text-3xl mx-auto mb-3" />
        <h4 className="text-primary font-bold text-2xl">2027</h4>
        <p className="text-textMuted">Graduation Year</p>
      </div>

      <div className="glass p-6 rounded-xl border border-primary/10 text-center hover:scale-105 transition-all duration-300">
        <FaLaptopCode className="text-primary text-3xl mx-auto mb-3" />
        <h4 className="text-primary font-bold text-2xl">1+</h4>
        <p className="text-textMuted">Internships</p>
      </div>

    </div>
  </motion.div>
</Section>


);
};

export default About;
