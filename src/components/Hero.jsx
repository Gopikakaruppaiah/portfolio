import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { portfolioData } from '../data';

const Hero = () => {
  return (
    <div
      id="home"
      className="h-screen w-full bg-background flex items-center justify-center pt-20"
    >
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between w-full">

        {/* LEFT SIDE TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center h-full w-full md:w-3/5"
        >
          <p className="text-secondary text-lg font-medium tracking-widest mb-2">
            HELLO, I'M
          </p>

          <h2 className="text-5xl sm:text-7xl font-bold text-textMain mb-4">
            {portfolioData.name}
          </h2>

          <h3 className="text-2xl sm:text-4xl font-bold text-textMuted mb-6 h-12">
            A{' '}
            <span className="text-primary">
              <Typewriter
                words={portfolioData.roles}
                loop={0}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h3>

          <p className="text-textMuted max-w-xl text-lg mb-8 leading-relaxed">
            {portfolioData.tagline}
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap items-center gap-4">

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-primary text-textMain rounded-lg font-semibold hover:bg-blue-600 transition-all duration-300"
            >
              View Resume
            </a>

            <a
              href="/resume.pdf"
              download
              className="px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300"
            >
              Contact Me
            </a>

            {/* SOCIAL LINKS */}
            <div className="flex items-center gap-4 ml-2">
              <a
                href={`https://${portfolioData.contact.linkedin}`}
                target="_blank"
                rel="noreferrer"
                className="text-textMuted hover:text-primary transition-colors text-2xl"
              >
                <FaLinkedin />
              </a>

              <a
                href={`https://${portfolioData.contact.github}`}
                target="_blank"
                rel="noreferrer"
                className="text-textMuted hover:text-primary transition-colors text-2xl"
              >
                <FaGithub />
              </a>
            </div>

          </div>
        </motion.div>

        {/* RIGHT SIDE IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:flex w-full md:w-2/5 justify-center mt-10 md:mt-0"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl"></div>

            {/* ✅ FIXED IMAGE (PUBLIC FOLDER) */}
            <img
              src="/profile.jpg"
              alt="Gopika M"
              className="relative z-10 w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-card shadow-2xl"
            />
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Hero;