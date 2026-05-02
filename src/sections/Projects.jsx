import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import SectionHeading from '../components/ui/SectionHeading';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export default function Projects() {
  const projects = [
    {
      title: 'Quickeats - MERN',
      description: 'A full-stack food delivery application with user authentication, restaurant browsing, cart management, and order tracking.',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop', // Placeholder image
      tags: ['MongoDB', 'Express', 'React', 'Node.js'],
      github: 'https://github.com/Meghana-564/Quickeats-mern',
      demo: '#',
    },
    {
      title: 'Multi-Goal-Tracker',
      description: 'An interactive platform to build, track, and share multiple roadmaps and goals. Features progress tracking and user authentication.',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=800&auto=format&fit=crop', // Placeholder image
      tags: ['React', 'Node.js', 'MongoDB', 'JWT'],
      github: 'https://github.com/Meghana-564/Multi-Goal-Tracker',
      demo: '#',
    },
    {
      title: 'MERN To-Do Application',
      description: 'A robust task management application with drag-and-drop features, categorization, and persistent storage.',
      image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=800&auto=format&fit=crop', // Placeholder image
      tags: ['MERN Stack', 'Redux', 'Material UI'],
      github: 'https://github.com/Meghana-564/Mern--To-Do-List',
      demo: '#',
    },
    {
      title: 'Ebook Store Website',
      description: 'A responsive frontend for an online ebook store featuring smooth animations, filtering, and a modern UI.',
      image: 'https://images.unsplash.com/photo-1526243741027-444d633d7365?q=80&w=800&auto=format&fit=crop', // Placeholder image
      tags: ['React', 'Tailwind CSS', 'Framer Motion'],
      github: 'https://github.com/Meghana-564/E-Book-Store',
      demo: '#',
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 blur-[100px] rounded-full pointer-events-none -translate-y-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading title="Featured Projects" subtitle="My recent work" />

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mt-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <Tilt 
                tiltMaxAngleX={5} 
                tiltMaxAngleY={5} 
                scale={1.02} 
                transitionSpeed={2500}
                className="h-full"
              >
                <div 
                  className="glass glass-hover rounded-2xl overflow-hidden h-full flex flex-col group relative cursor-pointer"
                  onClick={() => window.open(project.github, '_blank')}
                >
                  {/* Glowing border effect on hover */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-2xl transition-colors duration-500 z-20 pointer-events-none"></div>

                  {/* Project Image */}
                  <div className="relative h-60 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10 opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Hover Actions Overlay */}
                    <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[var(--bg-color)]/40 backdrop-blur-sm">
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="w-12 h-12 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center text-foreground transition-colors duration-300 transform hover:scale-110"
                      >
                        <FaGithub size={20} />
                      </a>
                      <a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="w-12 h-12 rounded-full bg-white/10 hover:bg-secondary flex items-center justify-center text-foreground transition-colors duration-300 transform hover:scale-110"
                      >
                        <FaExternalLinkAlt size={18} />
                      </a>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6 flex-1 flex flex-col relative z-10">
                    <h3 className="text-2xl font-bold font-sora mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-foreground/70 text-sm mb-6 flex-1">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags.map((tag, tIdx) => (
                        <span 
                          key={tIdx} 
                          className="px-3 py-1 text-xs rounded-full border border-white/10 bg-white/5 text-foreground/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
