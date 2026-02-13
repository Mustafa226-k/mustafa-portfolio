import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { Cpu, Code2, Database, Globe, Brain, Terminal, type LucideIcon } from 'lucide-react';

interface SkillCategoryProps {
  title: string;
  skills: string[];
  icon: LucideIcon;
  delay: number;
}

const SkillCategory = ({ title, skills, icon: Icon, delay }: SkillCategoryProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: delay * 0.2 }}
      className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:border-accent-pink/50 transition-colors group"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-gradient-to-br from-accent-blue to-accent-pink rounded-lg text-white">
          <Icon size={20} />
        </div>
        <h3 className="text-xl font-game text-white group-hover:text-accent-pink transition-colors">{title}</h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <span
            key={idx}
            className="px-3 py-1 bg-white/5 text-sm text-gray-300 border border-white/10 rounded-full hover:bg-accent-blue/20 hover:border-accent-blue hover:text-white transition-all cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const categories = [
    { title: "Languages", skills: resumeData.skills.languages, icon: Code2 },
    { title: "Frontend", skills: resumeData.skills.frontend, icon: Globe },
    { title: "Backend", skills: resumeData.skills.backend, icon: Terminal },
    { title: "Databases", skills: resumeData.skills.databases, icon: Database },
    { title: "AI & Cloud", skills: resumeData.skills.ai_cloud, icon: Brain },
    { title: "Tools & Core", skills: [...resumeData.skills.tools, ...resumeData.skills.concepts], icon: Cpu },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-blue/10 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-game font-bold items-center justify-center flex gap-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-pink">
              Character Stats
            </span>
          </h2>
          <div className="w-24 h-1 bg-accent-pink mx-auto mt-4 rounded-full" />
          <p className="text-gray-400 mt-4 max-w-lg mx-auto">
            Technological proficiency and combat-ready skills for full-stack development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <SkillCategory key={idx} {...cat} delay={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
