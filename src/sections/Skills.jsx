import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { 
  FaReact, FaNodeJs, FaPython, FaHtml5, FaCss3Alt, FaDocker, FaAws 
} from 'react-icons/fa';
import { 
  SiMongodb, SiExpress, SiTailwindcss, SiJavascript, SiTypescript, SiPostgresql, SiGit 
} from 'react-icons/si';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', icon: <FaReact />, level: 90, color: 'text-[#61DAFB]' },
        { name: 'JavaScript', icon: <SiJavascript />, level: 85, color: 'text-[#F7DF1E]' },
        { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 95, color: 'text-[#06B6D4]' },
        { name: 'HTML5/CSS3', icon: <FaHtml5 />, level: 95, color: 'text-[#E34F26]' },
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: <FaNodeJs />, level: 80, color: 'text-[#339933]' },
        { name: 'Express', icon: <SiExpress />, level: 85, color: 'text-foreground' },
        { name: 'Python', icon: <FaPython />, level: 75, color: 'text-[#3776AB]' },
      ]
    },
    {
      title: 'Database & Cloud',
      skills: [
        { name: 'MongoDB', icon: <SiMongodb />, level: 85, color: 'text-[#47A248]' },
        { name: 'PostgreSQL', icon: <SiPostgresql />, level: 70, color: 'text-[#4169E1]' },
        { name: 'AWS', icon: <FaAws />, level: 60, color: 'text-[#FF9900]' },
      ]
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git', icon: <SiGit />, level: 90, color: 'text-[#F05032]' },
        { name: 'Docker', icon: <FaDocker />, level: 65, color: 'text-[#2496ED]' },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <SectionHeading title="My Skills" subtitle="What I do" />

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass glass-hover p-6 rounded-2xl group transition-colors duration-300"
            >
              <h3 className="text-xl font-sora font-bold mb-6 text-foreground group-hover:text-primary transition-colors">
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`${skill.color} text-xl`}>{skill.icon}</span>
                        <span className="text-foreground/90 font-medium">{skill.name}</span>
                      </div>
                      <span className="text-sm text-foreground/50">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (sIdx * 0.1) }}
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full relative"
                      >
                        <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]"></div>
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
