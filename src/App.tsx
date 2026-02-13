import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-deep text-white font-sans selection:bg-accent-pink selection:text-white overflow-hidden">
      <Navbar />

      <main className="relative z-10 space-y-20 pb-20">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>

      {/* Global Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Animated Blobs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-blue/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], x: [0, -30, 0], y: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-pink/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[40%] left-[20%] w-[30%] h-[30%] bg-accent-gold/5 rounded-full blur-[100px]"
        />
      </div>
    </div>
  );
}

export default App;
