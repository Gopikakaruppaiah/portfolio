import React, { useState } from 'react';
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';

const Navbar = ({ darkMode, setDarkMode }) => {
  const [nav, setNav] = useState(false);

  const links = [
    { id: 1, name: 'Home', href: '#home' },
    { id: 2, name: 'About', href: '#about' },
    { id: 3, name: 'Education', href: '#education' },
    { id: 4, name: 'Skills', href: '#skills' },
    { id: 5, name: 'Experience', href: '#experience' },
    { id: 6, name: 'Projects', href: '#projects' },
    { id: 7, name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-card/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold text-primary"
        >
          Gopika M
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="text-textMain hover:text-primary transition-colors duration-300"
              >
                {link.name}
              </a>
            </li>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-2xl text-primary hover:scale-110 transition-transform"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </ul>

        {/* Mobile Icons */}
        <div
          onClick={() => setNav(!nav)}
          className="md:hidden cursor-pointer text-textMain z-50"
        >
          {nav ? <FaTimes size={25} /> : <FaBars size={25} />}
        </div>

        {/* Mobile Menu */}
        {nav && (
          <ul className="absolute top-20 left-0 w-full bg-card flex flex-col items-center py-8 gap-6 md:hidden">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => setNav(false)}
                  className="text-lg text-textMain hover:text-primary"
                >
                  {link.name}
                </a>
              </li>
            ))}

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="text-2xl text-primary"
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;