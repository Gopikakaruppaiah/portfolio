import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  return (
    <Section
  id="contact"
  name="contact"
  title="Get In Touch"
  className="bg-card"
>
      <div className="flex flex-col md:flex-row gap-12 mt-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2"
        >
          <p className="text-textMuted text-lg mb-8">
            I am always open to discussing new projects, creative ideas or opportunities to be part of your visions. Let's build something amazing together.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl">
                <FaPhoneAlt />
              </div>
              <div>
                <h4 className="text-textMain font-semibold">Phone</h4>
                <p className="text-textMuted">{portfolioData.contact.phone}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl">
                <FaEnvelope />
              </div>
              <div>
                <h4 className="text-textMain font-semibold">Email</h4>
                <p className="text-textMuted">{portfolioData.contact.email}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4 className="text-textMain font-semibold">Location</h4>
                <p className="text-textMuted">{portfolioData.contact.location}</p>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2"
        >
          <form className="glass p-8 rounded-2xl flex flex-col gap-4 border border-primary/20 shadow-lg shadow-primary/5">
            <div>
              <label className="text-textMain font-medium mb-2 block">Name</label>
              <input type="text" placeholder="John Doe" className="w-full p-3 rounded-lg bg-background border border-white/10 text-textMain focus:outline-none focus:border-primary transition-colors" />
            </div>
            <div>
              <label className="text-textMain font-medium mb-2 block">Email</label>
              <input type="email" placeholder="john@example.com" className="w-full p-3 rounded-lg bg-background border border-white/10 text-textMain focus:outline-none focus:border-primary transition-colors" />
            </div>
            <div>
              <label className="text-textMain font-medium mb-2 block">Subject</label>
              <input type="text" placeholder="Project Inquiry" className="w-full p-3 rounded-lg bg-background border border-white/10 text-textMain focus:outline-none focus:border-primary transition-colors" />
            </div>
            <div>
              <label className="text-textMain font-medium mb-2 block">Message</label>
              <textarea rows="4" placeholder="Hello..." className="w-full p-3 rounded-lg bg-background border border-white/10 text-textMain focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
            </div>
            <button type="button" className="w-full py-3 mt-4 bg-primary text-textMain font-bold rounded-lg hover:bg-blue-600 transition-colors shadow-lg shadow-primary/30">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </Section>
  );
};

export default Contact;
