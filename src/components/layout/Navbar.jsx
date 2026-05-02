import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('Home');
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, toggleTheme, isTransitioning } = useTheme();

  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-700 glass border-x-0 border-t-0 py-4">
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className="text-2xl font-sora font-bold z-50 flex items-center gap-2 group">
          <motion.div 
            className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-sm shadow-[var(--glow-shadow)] group-hover:animate-pulse-glow"
          >
            M
          </motion.div>
          <span className="text-foreground transition-colors duration-700 group-hover:text-primary">
            Meghana
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-all duration-300 hover:text-primary relative group ${
                active === link.name ? 'text-primary drop-shadow-[0_0_8px_var(--primary)]' : 'text-foreground/70'
              }`}
              onClick={() => setActive(link.name)}
            >
              {link.name}
              {active === link.name && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute -bottom-2 left-0 right-0 h-[2px] bg-gradient-to-r from-primary to-secondary rounded-full shadow-[0_0_10px_var(--primary)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 z-50">
          {/* Cinematic Theme Toggle */}
          <button 
            onClick={toggleTheme}
            disabled={isTransitioning}
            className="relative w-12 h-12 rounded-full glass flex items-center justify-center text-foreground hover:text-primary transition-all duration-500 overflow-hidden group shadow-[var(--glow-shadow)]"
            aria-label="Toggle Theme"
          >
            {/* Glowing orb behind icon */}
            <div className={`absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md`}></div>
            
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={isDark ? 'dark' : 'light'}
                initial={{ y: -30, opacity: 0, scale: 0.5, rotate: -180 }}
                animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
                exit={{ y: 30, opacity: 0, scale: 0.5, rotate: 180 }}
                transition={{ duration: 0.5, type: 'spring', stiffness: 300, damping: 20 }}
                className="relative z-10"
              >
                {isDark ? (
                  <FaMoon size={20} className="drop-shadow-[0_0_8px_rgba(168,85,247,0.8)] text-purple-400" />
                ) : (
                  <FaSun size={20} className="drop-shadow-[0_0_8px_rgba(250,204,21,0.8)] text-yellow-500" />
                )}
              </motion.div>
            </AnimatePresence>
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-2xl text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 glass flex flex-col items-center justify-center gap-8 z-40 md:hidden bg-background/90"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-2xl font-sora ${active === link.name ? 'text-primary drop-shadow-[0_0_10px_var(--primary)]' : 'text-foreground'}`}
                onClick={() => {
                  setActive(link.name);
                  setIsOpen(false);
                }}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
