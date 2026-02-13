import { motion } from 'framer-motion';
import { ChevronRight, Gamepad2 } from 'lucide-react';
import { resumeData } from '../data/resume';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center pt-20 overflow-hidden">

      {/* Background Elements (Abstract Landscape) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-0 w-full h-[50%] bg-gradient-to-t from-deep via-deep/80 to-transparent" />
        {/* Floating Particles (Emulated with CSS/Motion) */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-accent-gold/30 blur-[2px]"
            style={{
              width: Math.random() * 6 + 2 + 'px',
              height: Math.random() * 6 + 2 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 mb-4"
          >
            <div className="w-12 h-[2px] bg-accent-pink" />
            <span className="text-accent-pink font-bold tracking-widest text-sm uppercase">
              {/* Typewriter Effect */}
              {Array.from("Level 1 Developer").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-game font-bold leading-tight mb-6">
            <span className="text-white">MUSTAFA</span> <br />
            <motion.span
              className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-pink text-glow inline-block"
              animate={{
                backgroundPosition: ['0% center', '100% center', '0% center'],
                filter: ['hue-rotate(0deg)', 'hue-rotate(90deg)', 'hue-rotate(0deg)']
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            >
              KESSARIA
            </motion.span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-lg mb-8 leading-relaxed">
            {resumeData.title} based in <span className="text-white">{resumeData.contact.location}</span>.
            Crafting digital experiences with AI, React, and .NET.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-3 bg-white text-deep font-bold font-game tracking-widest flex items-center gap-2 rounded-sm hover:bg-accent-pink hover:text-white transition-all shadow-glow-pink"
            >
              Start Game <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border border-white/20 text-white font-bold font-game tracking-widest hover:border-accent-blue hover:text-accent-blue transition-all"
            >
              Resume
            </motion.a>
          </div>
        </motion.div>

        {/* Visual Content (Cards / Hero Image Placeholder) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          {/* Main "Card" Frame */}
          <div className="relative w-96 h-[500px] mx-auto bg-gradient-to-br from-white/10 to-transparent backdrop-blur-lg border border-white/20 rounded-xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
            {/* Character Image Placeholder */}
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center group cursor-pointer">
              <div className="text-center">
                <Gamepad2 size={64} className="mx-auto text-accent-blue mb-4 animate-bounce" />
                <span className="font-game text-xl text-white/80">Summon Hero</span>
                <p className="text-xs text-white/50 mt-2">(Select your character)</p>
              </div>
              {/* Once user has image, replace with: <img src="..." className="w-full h-full object-cover" /> */}
            </div>

            {/* Card Stats UI */}
            <div className="absolute bottom-0 w-full p-6 bg-gradient-to-t from-deep to-transparent">
              <h3 className="text-2xl font-game text-white">Mustafa K.</h3>
              <div className="flex gap-2 mt-2">
                <span className="px-2 py-1 bg-accent-blue/20 text-accent-blue text-xs rounded border border-accent-blue/30">INT: 99</span>
                <span className="px-2 py-1 bg-accent-pink/20 text-accent-pink text-xs rounded border border-accent-pink/30">DEX: 85</span>
              </div>
            </div>
          </div>

          {/* Floating UI Elements behind */}
          <div className="absolute top-10 -right-10 w-64 h-80 bg-accent-blue/10 rounded-xl border border-accent-blue/20 -z-10 animate-pulse" />
          <div className="absolute -bottom-5 -left-10 w-64 h-64 bg-accent-pink/10 rounded-full blur-2xl -z-10" />

        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
