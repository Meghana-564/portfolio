import { useTheme } from '../../context/ThemeContext';
import { motion } from 'framer-motion';

export default function Backgrounds() {
  const { isDark } = useTheme();

  return (
    <>
      {/* Light Mode: Aurora Background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isDark ? 0 : 1 }}
        transition={{ duration: 1.5 }}
        className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#e2e8f0]"
      >
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-r from-blue-300/40 to-purple-300/40 blur-[120px] mix-blend-multiply animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-r from-pink-300/40 to-yellow-200/40 blur-[120px] mix-blend-multiply animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[50%] h-[50%] rounded-full bg-gradient-to-r from-green-200/40 to-emerald-200/40 blur-[120px] mix-blend-multiply animate-blob animation-delay-4000"></div>
      </motion.div>

      {/* Dark Mode: Cyberpunk Glowing Grid & Stars */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isDark ? 1 : 0 }}
        transition={{ duration: 1.5 }}
        className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#050505]"
      >
        {/* Animated Perspective Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [transform:perspective(1000px)_rotateX(60deg)_translateY(-100px)_translateZ(-200px)] animate-[grid_20s_linear_infinite] opacity-30"></div>
        
        {/* Dark Mode Blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
        
        {/* Floating Stars/Particles (CSS generated for performance) */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full shadow-[0_0_10px_#fff]"
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
                opacity: Math.random() * 0.5 + 0.1,
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{
                y: [null, Math.random() * -100 - 50],
                opacity: [null, Math.random() * 0.8 + 0.2, 0]
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: 'linear'
              }}
            />
          ))}
        </div>
      </motion.div>
    </>
  );
}
