import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { fadeUp, staggerContainer } from '../utils/animations';

export default function About() {
  return (
    <section id="about" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="pr-lg-10"
          >
            <motion.span variants={fadeUp} className="text-primary tracking-[0.2em] uppercase text-sm font-semibold block mb-4">
              Who Are We!
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-5xl md:text-6xl font-serif text-foreground mb-8 leading-tight">
              Perfection Meets <br/><span className="italic text-muted-foreground font-light">Creation.</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="w-16 h-[1px] bg-primary mb-8"></motion.div>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg mb-6 leading-relaxed font-light">
              Great to see you at Humble Retreat Habitat Hotel & Resort, where perfection meets creation. One of the best luxury hotels in Jaipur, where you can dive into unforgettable experiences that rejuvenate your happiness, body, and soul.
            </motion.p>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg mb-10 leading-relaxed font-light">
              Besides its panoramic landscape and modern architecture, this hotel is just beautiful to spend your day, celebrate an occasion or attend a business event. Each corner of this spot has original grandeur.
            </motion.p>
            <motion.button variants={fadeUp} className="flex items-center gap-3 text-sm tracking-widest uppercase font-semibold text-foreground hover:text-primary transition-colors group">
              Contact Us <ChevronRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </motion.div>

          <div className="relative h-[600px] w-full">
            <motion.img 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              src="https://www.humblehotelresort.com/wp-content/uploads/2025/04/home-1.png" 
              alt="Resort Exterior" 
              className="absolute top-0 right-0 w-4/5 h-4/5 object-cover z-10 shadow-2xl rounded-tr-[100px] rounded-bl-[100px]"
            />
            <motion.img 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              src="https://www.humblehotelresort.com/wp-content/uploads/2025/04/home2.png" 
              alt="Resort Details" 
              className="absolute bottom-0 left-0 w-3/5 h-2/3 object-cover z-20 border-[12px] border-background shadow-2xl rounded-tl-[60px] rounded-br-[60px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
