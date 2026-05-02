import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import SectionHeading from '../components/ui/SectionHeading';

export default function About() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 relative z-10" ref={containerRef}>
      <div className="container mx-auto px-6">
        <SectionHeading title="About Me" subtitle="Get to know me" />

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
            className="glass glass-hover p-8 md:p-12 rounded-3xl relative overflow-hidden group max-w-3xl text-center"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors duration-500"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl group-hover:bg-secondary/20 transition-colors duration-500"></div>
            
            <h3 className="text-2xl md:text-3xl font-sora font-bold mb-6">
              I'm <span className="text-primary">Meghana</span>, a passionate developer.
            </h3>
            
            <div className="space-y-6 text-foreground/70 leading-relaxed text-lg mb-10">
              <p>
                I am currently pursuing my B.Tech in Computer Science Engineering, graduating in 2027. Based in Andhra Pradesh, India, I specialize in the MERN stack and have a deep enthusiasm for Artificial Intelligence and content creation.
              </p>
              <p>
                My journey in tech is driven by curiosity and a desire to build solutions that matter. Whether it's crafting beautiful user interfaces or designing robust backend systems, I pour my heart into every line of code.
              </p>
            </div>

            <a 
              href="#contact" 
              className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-background font-semibold font-sora hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(0,242,254,0.4)]"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
