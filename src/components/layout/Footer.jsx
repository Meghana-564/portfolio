import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaHeart } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-8 border-t border-white/10 glass mt-20 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[100px] bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 z-10 relative">
        <div className="flex flex-col items-center md:items-start">
          <a href="#home" className="text-xl font-sora font-bold text-foreground mb-2">
            Meghana
          </a>
          <p className="text-gray-400 text-sm flex items-center gap-1">
            Built with <motion.span 
              animate={{ scale: [1, 1.2, 1] }} 
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <FaHeart className="text-red-500" />
            </motion.span> by Meghana © {currentYear}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <SocialIcon href="https://github.com/Meghana-564" icon={<FaGithub />} />
          <SocialIcon href="https://linkedin.com/" icon={<FaLinkedin />} />
          <SocialIcon href="https://instagram.com/" icon={<FaInstagram />} />
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ href, icon }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-300 hover:text-primary hover:border-primary transition-all duration-300 hover:scale-110"
    >
      {icon}
    </a>
  );
}
