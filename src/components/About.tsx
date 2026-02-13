import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { Scroll, MapPin } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Visual / Image Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative z-10 bg-gradient-to-tr from-accent-blue/20 to-accent-pink/20 p-1 rounded-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
            <div className="bg-deep rounded-xl p-6 border border-white/10 backdrop-blur-xl">
              <div className="aspect-square bg-black/50 rounded-lg flex items-center justify-center border border-white/5">
                <span className="text-gray-500 font-game">Unit Image Classified</span>
              </div>

              <div className="mt-4 flex justify-between items-center">
                <div>
                  <h3 className="text-white font-bold font-game">Mustafa K.</h3>
                  <div className="flex items-center gap-1 text-xs text-accent-blue">
                    <MapPin size={12} /> {resumeData.contact.location}
                  </div>
                </div>
                <div className="px-3 py-1 bg-white/10 rounded border border-white/10 text-xs font-mono text-accent-pink">
                  LVL 22
                </div>
              </div>
            </div>
          </div>

          {/* Background Decoration */}
          <div className="absolute top-10 -left-10 w-full h-full border-2 border-accent-blue/30 rounded-2xl -z-10" />
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-game font-bold text-white mb-6 flex items-center gap-3">
            <Scroll className="text-accent-gold" />
            The Lore
          </h2>

          <div className="space-y-4 text-gray-300 leading-relaxed text-lg">
            <p>
              Enthusiastic <span className="text-white font-bold">BCA graduate</span> and active learner with hands-on experience building full-stack web applications.
            </p>
            <p>
              Like a mage crafting spells, I specialize in <span className="text-accent-blue">React.js</span> and <span className="text-accent-blue">Node.js</span> to summon intelligent, responsive interfaces.
              My quest involves integrating <span className="text-accent-pink">AI solutions</span> (OpenAI) to enhance user interactions.
            </p>
            <p>
              Currently expanding my skill tree in modern web technologies and desktop application development with .NET.
            </p>
          </div>

          <div className="mt-8 flex gap-4">
            <div className="p-4 bg-white/5 border-l-4 border-accent-gold rounded-r-lg">
              <h4 className="font-bold text-accent-gold font-game">Main Quest</h4>
              <p className="text-sm text-gray-400">Developing high-performance full-stack applications.</p>
            </div>
            <div className="p-4 bg-white/5 border-l-4 border-accent-pink rounded-r-lg">
              <h4 className="font-bold text-accent-pink font-game">Side Quest</h4>
              <p className="text-sm text-gray-400">Exploring Generative AI & ML integration.</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
