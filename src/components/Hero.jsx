import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <img 
          src="https://www.humblehotelresort.com/wp-content/uploads/2025/05/banner-3-1620x548.jpg" 
          alt="Humble Resort Exterior" 
          className="w-full h-full object-cover opacity-50"
        />
      </motion.div>
      
      <motion.div style={{ opacity }} className="relative z-10 text-center px-6 max-w-6xl mx-auto mt-20">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.2 }}
          className="text-primary font-sans tracking-[0.3em] uppercase text-sm mb-6 drop-shadow-md"
        >
          Resort which brings serenity, modernity and outstanding cuisine!
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.4 }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif text-white mb-8 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
        >
          Welcome!
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3.8 }}
          className="text-xl md:text-2xl text-white/90 font-light max-w-3xl mx-auto leading-relaxed drop-shadow-md"
        >
          Our Hotels & Resorts remain stylish, modern, forward thinking global leader in hospitality.
        </motion.p>
      </motion.div>
    </section>
  );
}
