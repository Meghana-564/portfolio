import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { FaGithub, FaLinkedin, FaInstagram, FaReact, FaNodeJs, FaPython } from 'react-icons/fa';
import { SiMongodb, SiTailwindcss, SiJavascript } from 'react-icons/si';

export default function Hero() {
  const floatingIcons = [
    { Icon: FaReact, color: 'text-[#61DAFB]', delay: 0, x: -100, y: -150, size: 40 },
    { Icon: FaNodeJs, color: 'text-[#339933]', delay: 0.2, x: 150, y: -100, size: 50 },
    { Icon: SiMongodb, color: 'text-[#47A248]', delay: 0.4, x: -150, y: 100, size: 35 },
    { Icon: FaPython, color: 'text-[#3776AB]', delay: 0.6, x: 100, y: 150, size: 45 },
    { Icon: SiTailwindcss, color: 'text-[#06B6D4]', delay: 0.8, x: -50, y: -200, size: 30 },
    { Icon: SiJavascript, color: 'text-[#F7DF1E]', delay: 1, x: 200, y: 50, size: 40 },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>

      {/* Floating Tech Icons */}
      <div className="absolute inset-0 pointer-events-none z-0 hidden md:block">
        <div className="relative w-full h-full flex items-center justify-center">
          {floatingIcons.map((item, index) => (
            <motion.div
              key={index}
              className={`absolute ${item.color} opacity-30`}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{ 
                x: item.x, 
                y: item.y, 
                opacity: 0.3,
                rotate: [0, 10, -10, 0]
              }}
              transition={{
                x: { duration: 2, ease: "easeOut", delay: item.delay },
                y: { duration: 2, ease: "easeOut", delay: item.delay },
                opacity: { duration: 1, delay: item.delay },
                rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: item.delay }}
              >
                <item.Icon size={item.size} />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-8 rounded-full p-1 bg-gradient-to-r from-primary to-secondary relative group"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-secondary blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="w-full h-full rounded-full bg-[var(--bg-color)] flex items-center justify-center relative z-10 overflow-hidden border-2 border-transparent">
            {/* Using a placeholder or initials until an actual image is provided */}
            <span className="text-4xl font-bold font-sora text-primary">M</span>
          </div>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl font-sora text-foreground/90 mb-4"
        >
          Hello, I'm <span className="text-foreground font-bold">Meghana</span>
        </motion.h2>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold font-sora mb-6 h-20 md:h-24"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-purple-500">
            <Typewriter
              words={['Creative Tech Enthusiast']}
              loop={true}
              cursor
              cursorStyle='_'
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="max-w-2xl mx-auto text-foreground/70 text-base md:text-lg mb-10"
        >
          B.Tech CSE Student @ Prasad V Potluri Siddhartha Institute of Technology. Passionate about building modern, scalable web applications and exploring the world of AI.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a href="#projects" className="w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-background font-semibold font-sora hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(0,242,254,0.4)]">
            View Projects
          </a>
          <a href="#contact" className="w-full sm:w-auto px-8 py-3 rounded-full border border-primary text-primary font-semibold font-sora hover:bg-primary/10 transition-colors duration-300">
            Download Resume
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex items-center justify-center gap-6"
        >
          <SocialLink href="https://github.com/Meghana-564" icon={<FaGithub size={24} />} />
          <SocialLink href="https://linkedin.com/" icon={<FaLinkedin size={24} />} />
          <SocialLink href="https://instagram.com/" icon={<FaInstagram size={24} />} />
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a 
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/70 hover:text-primary transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 border-2 border-current rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-2 bg-current rounded-full" />
        </motion.div>
      </motion.a>
    </section>
  );
}

function SocialLink({ href, icon }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-foreground/70 hover:text-primary transition-colors hover:scale-110 transform duration-300"
    >
      {icon}
    </a>
  );
}
