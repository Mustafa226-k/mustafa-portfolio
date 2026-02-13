import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { Mail, Linkedin, Github, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-[50%] bg-gradient-to-t from-black to-transparent -z-10" />

      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-lg border border-white/10 p-12 rounded-3xl relative overflow-hidden"
        >
          {/* Decorative corner accents */}
          <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-accent-pink/50 rounded-tl-3xl" />
          <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-accent-blue/50 rounded-br-3xl" />

          <h2 className="text-4xl font-game font-bold text-white mb-6">Start a New Game</h2>
          <p className="text-gray-400 mb-8 text-lg">
            Ready to collaborate on the next big project? Send a summons.
          </p>

          <div className="flex justify-center gap-6 mb-10">
            <a href={`mailto:${resumeData.contact.email}`} className="group flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:bg-accent-pink group-hover:text-white transition-all">
                <Mail size={24} />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors">Email</span>
            </a>

            <a href={resumeData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:bg-[#0077b5] group-hover:text-white transition-all">
                <Linkedin size={24} />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors">LinkedIn</span>
            </a>

            <a href={resumeData.contact.github} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:bg-white group-hover:text-black transition-all">
                <Github size={24} />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors">GitHub</span>
            </a>
          </div>

          <div className="inline-block relative">
            <a
              href={`mailto:${resumeData.contact.email}`}
              className="px-10 py-4 bg-gradient-to-r from-accent-blue to-accent-pink rounded-lg font-bold font-game tracking-widest text-white shadow-glow hover:scale-105 transition-transform flex items-center gap-3"
            >
              <Send size={18} /> Send Message
            </a>
          </div>
        </motion.div>

        <footer className="mt-16 text-gray-600 text-sm font-game">
          <p>© 2026 {resumeData.name}. All Rights Reserved.</p>
          <p className="text-xs mt-2">Level 100 Boss Design</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
