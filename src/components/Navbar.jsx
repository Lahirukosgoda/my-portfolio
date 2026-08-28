import React, { useState } from 'react';
import { navLinks } from '../constants';
import { Menu, X } from 'lucide-react';

// 1. REACT COMPONENT
// A React component is a reusable function that returns HTML-like layout (JSX).
const Navbar = () => {
  // REACT STATE (Memory variables for state management)
  // State 1: Tracks if the mobile hamburger menu is open (true) or closed (false)
  const [isOpen, setIsOpen] = useState(false);
  // State 2: Tracks which link is currently active
  const [active, setActive] = useState('Home');

  // 4. EVENT HANDLER FUNCTION
  // Handles smooth scrolling to sections when a navigation link is clicked
  const handleNavClick = (id, title) => {
    setActive(title);
    setIsOpen(false); // Close mobile menu on link click

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 2. JSX (JavaScript XML - HTML structure mixed inside JavaScript)
  return (
    // 3. className (Used in React instead of standard HTML 'class' to apply CSS classes)
    <header className="fixed top-0 left-0 w-full z-50 bg-[#050816]/80 backdrop-blur-md border-b border-slate-800/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* LOGO */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero', 'Home');
          }}
          className="text-2xl font-extrabold tracking-wider font-heading text-white flex items-center gap-1 group"
        >
          <span className="text-purple-500 group-hover:text-purple-400 transition-colors">&lt;</span>
          LAHIRU
          <span className="text-purple-500 group-hover:text-purple-400 transition-colors">/&gt;</span>
        </a>

        {/* DESKTOP NAVIGATION LINKS */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = active === link.title;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id, link.title)}
                className={`text-sm font-medium transition-all duration-200 relative py-1 ${
                  isActive
                    ? 'text-purple-400 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.title}
                
                {/* Active link underline indicator */}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-purple-500 rounded-full animate-fadeIn" />
                )}
              </button>
            );
          })}
        </nav>

        {/* MOBILE HAMBURGER BUTTON */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {/* Show 'X' icon if menu is open, otherwise show Hamburger 'Menu' icon */}
            {isOpen ? <X className="w-6 h-6 text-purple-400" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {isOpen && (
        <div className="md:hidden bg-[#0b0f19] border-b border-slate-800 px-6 py-4 flex flex-col gap-4 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id, link.title)}
              className={`text-left text-base font-medium py-2 transition-colors ${
                active === link.title
                  ? 'text-purple-400 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.title}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
