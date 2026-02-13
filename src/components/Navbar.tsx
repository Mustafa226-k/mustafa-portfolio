import { useState, useEffect } from 'react';
import { Menu, X, Github } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Game', href: '#hero' }, // Maps to Home/Hero
    { name: 'Cards', href: '#projects' }, // Maps to Projects
    { name: 'Stats', href: '#skills' }, // Maps to Skills
    { name: 'Community', href: '#contact' }, // Maps to Contact
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-deep/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-game font-bold tracking-widest text-white hover:text-accent-pink transition-colors relative group"
        >
          <motion.span
            animate={{ textShadow: ["0 0 0px #ff75c3", "0 0 10px #ff75c3", "0 0 0px #ff75c3"] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            KAMUI
          </motion.span>
          <span className="text-xs font-sans text-accent-blue ml-2 tracking-normal group-hover:text-white transition-colors">// PORTFOLIO</span>
        </motion.a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-sm font-bold uppercase tracking-widest hover:text-accent-pink hover:glow-pink transition-all"
            >
              {link.name}
            </motion.a>
          ))}

          <motion.a
            href="https://github.com/Mustafa226-k"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            className="px-6 py-2 border border-white/20 rounded-sm hover:bg-white/10 hover:border-accent-pink transition-all font-game text-sm flex items-center gap-2"
          >
            <Github size={16} /> GitHub
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-deep/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-6 text-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-game hover:text-accent-pink"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
