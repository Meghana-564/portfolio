import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [clickPos, setClickPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const savedTheme = localStorage.theme;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    setIsDark(initialDark);
    if (initialDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const playSound = (isGoingDark) => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = 'sine';
      // Futuristic sweep up for light mode, sweep down for dark mode
      osc.frequency.setValueAtTime(isGoingDark ? 800 : 200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(isGoingDark ? 200 : 800, ctx.currentTime + 0.3);
      
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch (e) {
      console.log('Audio disabled or not supported');
    }
  };

  const toggleTheme = useCallback((e) => {
    // Prevent double clicking while transitioning
    if (isTransitioning) return;
    
    // Get click coordinates for the ripple origin
    if (e) {
      setClickPos({ x: e.clientX, y: e.clientY });
    } else {
      setClickPos({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    }

    setIsTransitioning(true);
    const newThemeDark = !isDark;
    
    // Play sound
    playSound(newThemeDark);

    // Apply the actual theme change halfway through the animation
    setTimeout(() => {
      setIsDark(newThemeDark);
      if (newThemeDark) {
        document.documentElement.classList.add('dark');
        localStorage.theme = 'dark';
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.theme = 'light';
      }
    }, 400);

    // End transition
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1200);
  }, [isDark, isTransitioning]);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, isTransitioning }}>
      {children}
      
      {/* Cinematic Ripple Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ 
              clipPath: `circle(0px at ${clickPos.x}px ${clickPos.y}px)`,
              backgroundColor: isDark ? '#e2e8f0' : '#0a0a0a' // Next theme's dominant color
            }}
            animate={{ 
              clipPath: `circle(${Math.max(window.innerWidth, window.innerHeight) * 2}px at ${clickPos.x}px ${clickPos.y}px)`,
              opacity: [1, 1, 0]
            }}
            transition={{ 
              duration: 1.2, 
              ease: [0.22, 1, 0.36, 1],
              opacity: { times: [0, 0.8, 1], duration: 1.2 }
            }}
            className="fixed inset-0 z-[9999] pointer-events-none mix-blend-overlay"
          />
        )}
      </AnimatePresence>
    </ThemeContext.Provider>
  );
};
