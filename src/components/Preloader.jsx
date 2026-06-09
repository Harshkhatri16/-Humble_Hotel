import { motion } from 'framer-motion';
import logoImg from '../assets/Logo.png';

export default function Preloader() {
  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ 
        y: "-100%",
        transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } 
      }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background select-none pointer-events-auto"
    >
      {/* Background ambient glow */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: [0.15, 0.3, 0.15],
          scale: [0.9, 1.1, 0.9],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute w-[400px] h-[400px] rounded-full bg-primary/10 blur-[80px]"
      />

      <motion.div 
        exit={{ 
          opacity: 0,
          y: -80,
          transition: { duration: 0.6, ease: [0.36, 0, 0.66, 1] }
        }}
        className="relative flex flex-col items-center gap-6"
      >
        {/* Logo coming from TOP */}
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.95 }}
          animate={{ 
            opacity: 1, 
            y: 0, 
            scale: 1,
            transition: { 
              duration: 1.2, 
              ease: [0.16, 1, 0.3, 1] 
            }
          }}
        >
          {/* Breathing/Shimmering Logo */}
          <motion.img 
            src={logoImg} 
            alt="Humble Hotel Logo" 
            className="h-24 md:h-32 w-auto object-contain drop-shadow-[0_10px_20px_rgba(var(--primary),0.15)]"
            animate={{
              scale: [1, 1.05, 1],
              filter: [
                "drop-shadow(0 4px 10px rgba(0, 0, 0, 0.1))",
                "drop-shadow(0 8px 25px rgba(0, 0, 0, 0.15))",
                "drop-shadow(0 4px 10px rgba(0, 0, 0, 0.1))"
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Elegant Subtitle / Text Animation coming from BOTTOM */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            transition: { delay: 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }
          }}
          className="flex flex-col items-center text-center"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-light">
            Welcome to
          </span>
          <h1 className="text-lg md:text-xl font-serif mt-1 tracking-wider text-foreground font-medium">
            Humble Hotel
          </h1>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
