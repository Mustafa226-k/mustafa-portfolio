import { motion } from 'framer-motion';
import { resumeData, type Project } from '../data/resume';
import { ExternalLink, Github, Monitor } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative group perspective"
    >
      <div className="relative bg-[#1a0b2e]/80 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:border-accent-pink/50 transition-all duration-500 overflow-hidden transform hover:-translate-y-2 hover:shadow-glow-pink">

        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-accent-pink/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Content */}
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-white/5 rounded-lg border border-white/10">
              <Monitor className="text-accent-pink" size={24} />
            </div>
            <div className="flex gap-2">
              <a href={resumeData.contact.github} target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <Github size={20} className="text-gray-400 hover:text-white" />
              </a>
            </div>
          </div>

          <h3 className="text-2xl font-game font-bold text-white mb-2 group-hover:text-accent-pink transition-colors">
            {project.title}
          </h3>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t, i) => (
              <span key={i} className="text-xs font-bold px-2 py-1 bg-accent-blue/10 text-accent-blue rounded">
                {t}
              </span>
            ))}
          </div>

          <ul className="space-y-3 mb-6">
            {project.points.map((point, i) => (
              <li key={i} className="flex gap-3 text-gray-400 text-sm leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-pink shrink-0" />
                {point}
              </li>
            ))}
          </ul>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 border border-white/20 rounded-lg font-game text-sm uppercase tracking-wider hover:bg-accent-pink hover:border-accent-pink hover:text-white transition-all flex items-center justify-center gap-2"
          >
            Launch Project <ExternalLink size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <section id="projects" className="py-24 relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-game font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-accent-blue">
              Quest Log
            </span>
          </h2>
          <p className="text-white/60">Recent missions and completed projects.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {resumeData.experience.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
