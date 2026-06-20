import React from 'react';
import { portfolioData } from '../data';
import { FaLinkedin, FaGithub, FaAngleUp } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="w-full bg-background border-t border-white/10 pt-12 pb-6 relative">
      <div className="absolute -top-6 left-1/2 -translate-x-1/2">
        <Link to="home" smooth duration={500} className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center cursor-pointer shadow-lg shadow-primary/30 hover:-translate-y-2 transition-transform">
          <FaAngleUp size={24} />
        </Link>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold text-textMain tracking-wider mb-6">
          Gopika<span className="text-primary">.</span>
        </h2>
        
        <div className="flex gap-6 mb-8">
          <a href={`https://${portfolioData.contact.linkedin}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-textMuted hover:text-primary hover:bg-primary/10 transition-colors border border-white/5">
            <FaLinkedin size={20} />
          </a>
          <a href={`https://${portfolioData.contact.github}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-textMuted hover:text-primary hover:bg-primary/10 transition-colors border border-white/5">
            <FaGithub size={20} />
          </a>
        </div>
        
        <div className="flex gap-4 md:gap-8 text-sm text-textMuted mb-8 capitalize">
          <Link to="about" smooth duration={500} className="cursor-pointer hover:text-primary transition-colors">About</Link>
          <Link to="projects" smooth duration={500} className="cursor-pointer hover:text-primary transition-colors">Projects</Link>
          <Link to="contact" smooth duration={500} className="cursor-pointer hover:text-primary transition-colors">Contact</Link>
        </div>
        
        <p className="text-textMuted text-sm text-center">
          © 2026 {portfolioData.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
