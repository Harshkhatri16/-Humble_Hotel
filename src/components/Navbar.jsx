import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import logoImg from '../assets/Logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setIsOpen(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed z-50 top-0 w-full flex justify-center transition-all duration-500 ${scrolled ? 'pt-4 px-4' : 'pt-0 px-0'}`}>
      <motion.nav 
        initial={false}
        animate={{ 
          maxWidth: scrolled ? "56rem" : "100%",
          borderRadius: scrolled ? "9999px" : "0px"
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`mx-auto flex justify-between items-center glass-header w-full transition-all duration-500 relative ${scrolled ? 'px-8 py-3' : 'px-6 lg:px-12 py-4'}`}
      >
        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3"
        >
          <Link to="/" aria-label="Home" className="inline-block">
            <img src={logoImg} alt="Humble Hotel Logo" className="h-10 w-auto object-contain drop-shadow-sm cursor-pointer" />
          </Link>
        </motion.div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm tracking-widest uppercase font-medium text-foreground">
          <Link to="/" className="hover:text-primary transition-colors relative group">
            Home
            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link to="/about" className="hover:text-primary transition-colors relative group">
            About
            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link to="/rooms" className="hover:text-primary transition-colors relative group">
            Rooms
            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link to="/dining" className="hover:text-primary transition-colors relative group">
            Dining
            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link to="/gallery" className="hover:text-primary transition-colors relative group">
            Gallery
            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-xs tracking-widest hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/50">
            BOOK NOW
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-foreground focus:outline-none">
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute top-full left-4 right-4 mt-2 bg-background/95 backdrop-blur-2xl border border-border shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-2xl p-6 flex flex-col gap-2 z-40 md:hidden`}
          >
            <Link 
              to="/" 
              onClick={() => setIsOpen(false)} 
              className="text-xs uppercase tracking-[0.2em] font-medium text-foreground hover:text-primary transition-colors py-3 border-b border-border/40"
            >
              Home
            </Link>
            <Link 
              to="/about" 
              onClick={() => setIsOpen(false)} 
              className="text-xs uppercase tracking-[0.2em] font-medium text-foreground hover:text-primary transition-colors py-3 border-b border-border/40"
            >
              About
            </Link>
            <Link 
              to="/rooms" 
              onClick={() => setIsOpen(false)} 
              className="text-xs uppercase tracking-[0.2em] font-medium text-foreground hover:text-primary transition-colors py-3 border-b border-border/40"
            >
              Rooms
            </Link>
            <Link 
              to="/dining" 
              onClick={() => setIsOpen(false)} 
              className="text-xs uppercase tracking-[0.2em] font-medium text-foreground hover:text-primary transition-colors py-3 border-b border-border/40"
            >
              Dining
            </Link>
            <Link 
              to="/gallery" 
              onClick={() => setIsOpen(false)} 
              className="text-xs uppercase tracking-[0.2em] font-medium text-foreground hover:text-primary transition-colors py-3 border-b border-border/40"
            >
              Gallery
            </Link>
            <button className="bg-primary text-primary-foreground py-3 rounded-full text-xs font-bold tracking-widest hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/50 mt-3">
              BOOK NOW
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
