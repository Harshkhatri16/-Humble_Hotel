import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, BookOpen } from 'lucide-react';
import { fadeUp, staggerContainer } from '../utils/animations';

const menuSections = [
  {
    title: 'Starters',
    items: [
      {
        name: 'Truffle Mushroom Soup',
        desc: 'Creamy forest broth, parmesan crisp.',
        img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Herb-Crusted Goat Cheese',
        desc: 'Beet carpaccio, aged balsamic.',
        img: 'https://images.unsplash.com/photo-1523188011801-2e7d72e83fb5?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Smoked Salmon Tartare',
        desc: 'Citrus gel, dill aioli.',
        img: 'https://images.unsplash.com/photo-1498607762210-2de2e4bb36d9?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    title: 'Main Courses',
    items: [
      {
        name: 'Pan-Seared Sea Bass',
        desc: 'Lemon beurre blanc, charred asparagus.',
        img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Slow-Roasted Lamb Rack',
        desc: 'Red wine jus, rosemary mash.',
        img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Wild Mushroom Risotto',
        desc: 'Parmigiano-reggiano, white truffle oil.',
        img: 'https://images.unsplash.com/photo-1514516870925-0dc1a5415ea7?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    title: 'Desserts',
    items: [
      {
        name: 'Vanilla Bean Panna Cotta',
        desc: 'Berry coulis, almond tuile.',
        img: 'https://images.unsplash.com/photo-1529692236671-f1f30b9d7b4c?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Dark Chocolate Fondant',
        desc: 'Salted caramel, espresso cream.',
        img: 'https://images.unsplash.com/photo-1505253215407-6c05f5dfd411?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Seasonal Fruit Tart',
        desc: 'Pastry cream, citrus glaze.',
        img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80'
      }
    ]
  }
];

export default function Dining() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section id="dining" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative h-[700px] w-full overflow-hidden rounded-[40px]">
             <motion.img 
              initial={{ opacity: 0, scale: 1.1 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              src="https://www.humblehotelresort.com/wp-content/uploads/2025/04/cafe.jpg" 
              alt="Fine Dining" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 border border-white/20 rounded-[40px] m-4 pointer-events-none"></div>
          </div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="order-1 lg:order-2 lg:pl-10"
          >
            <motion.span variants={fadeUp} className="text-primary tracking-[0.2em] uppercase text-sm font-semibold block mb-4">
              Dining
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-5xl md:text-6xl font-serif text-foreground mb-8 leading-tight">
              First Class <br/><span className="italic text-muted-foreground font-light">Service.</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="w-16 h-[1px] bg-primary mb-8"></motion.div>
            <motion.h3 variants={fadeUp} className="text-2xl font-serif text-foreground mb-4">
              Savor the Best Flavors in Jaipur - Only at Humble Hotel & Resort.
            </motion.h3>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg mb-8 leading-relaxed font-light">
              In the era of distinctiveness, your preferences are imperative to our planning. A curated dining experience which ensures a memory that lasts. Are you ready to dine with luxe?
            </motion.p>
            <motion.ul variants={fadeUp} className="space-y-4 mb-10">
              <li className="flex items-center gap-3 text-foreground font-light">
                <Check className="w-5 h-5 text-primary" /> Multicuisine Restaurant
              </li>
              <li className="flex items-center gap-3 text-foreground font-light">
                <Check className="w-5 h-5 text-primary" /> Authentic Italian Dishes
              </li>
              <li className="flex items-center gap-3 text-foreground font-light">
                <Check className="w-5 h-5 text-primary" /> Cozy Cafe for Quick Bites
              </li>
            </motion.ul>
            <motion.button
              variants={fadeUp}
              onClick={() => setMenuOpen(true)}
              className="inline-flex items-center gap-3 bg-foreground text-background px-10 py-4 text-xs font-bold tracking-widest uppercase hover:bg-primary hover:text-white transition-all rounded-full shadow-xl"
            >
              <BookOpen className="w-4 h-4" />
              Explore Dining
            </motion.button>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm px-4 py-6 sm:px-6 sm:py-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-book-title"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative mx-auto w-full max-w-6xl max-h-[calc(100vh-4rem)] rounded-[48px] border border-border bg-background shadow-[0_30px_120px_rgba(0,0,0,0.35)] overflow-hidden"
            >
              <button
                onClick={() => setMenuOpen(false)}
                className="absolute top-6 right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/90 text-foreground hover:bg-white transition-colors shadow-lg focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-full overflow-hidden">
                <div className="absolute inset-x-0 top-0 flex justify-center pt-5">
                  <div className="w-[90%] max-w-5xl border-t border-border/40" />
                </div>
                <div className="absolute inset-y-0 left-1/2 hidden w-px bg-border/30 lg:block" />
                <div className="relative h-full overflow-y-auto snap-y snap-mandatory">
                  <div className="flex items-center justify-between gap-4 p-6 lg:px-10 lg:pt-10">
                    <div>
                      <p id="menu-book-title" className="text-xs uppercase tracking-[0.35em] text-muted-foreground font-semibold mb-2">
                        Dining Book
                      </p>
                      <h3 className="text-3xl font-serif text-foreground tracking-tight">Menu Pages</h3>
                    </div>
                    <p className="text-sm text-muted-foreground max-w-xl">
                      Scroll through the pages like a book to explore our seasonal dining menu. Enjoy one page at a time with a focused, immersive presentation.
                    </p>
                  </div>

                  {menuSections.map((section, index) => (
                    <div
                      key={section.title}
                      className="snap-start min-h-[calc(100vh-12rem)] border-t border-border/30 first:border-t-0 lg:min-h-[calc(100vh-10rem)]"
                    >
                      <div className="grid gap-6 p-6 lg:grid-cols-[1.05fr_0.95fr] lg:p-10 xl:p-12">
                        <div className="rounded-[36px] bg-white border border-border p-6 shadow-lg overflow-hidden lg:p-8">
                          <div className="flex flex-col gap-6">
                            <div className="space-y-2">
                              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground font-semibold">Chapter {index + 1}</p>
                              <h4 className="text-4xl font-serif text-foreground tracking-tight">{section.title}</h4>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                Discover our signature dishes presented in a refined book-style menu, designed to keep your focus on the flavors and presentation.
                              </p>
                            </div>

                            <div className="grid gap-4">
                              {section.items.map((item) => (
                                <div key={item.name} className="rounded-[24px] border border-border p-4 shadow-sm bg-white/95 sm:flex sm:items-center sm:gap-6">
                                  <img
                                    src={item.img}
                                    alt={item.name}
                                    className="h-28 w-full rounded-[20px] object-cover sm:w-[180px] sm:h-28"
                                  />
                                  <div className="flex-1">
                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                                      <span className="text-lg font-semibold text-foreground">{item.name}</span>
                                      <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Chef Selection</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="rounded-[36px] bg-[#f9f5ef] border border-border p-6 shadow-inner shadow-black/5 lg:p-8 flex flex-col justify-between">
                          <div className="space-y-6">
                            <div>
                              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground font-semibold mb-4">Book Notes</p>
                              <h4 className="text-3xl font-serif text-foreground leading-tight mb-4">Page {index * 2 + 2}</h4>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                Each page is crafted to accentuate the chef&apos;s selection with elegant imagery, rich descriptions, and a calm reading flow.
                              </p>
                            </div>
                            <div className="space-y-4 rounded-[28px] bg-white border border-border p-6">
                              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold mb-3">Chef&apos;s Notes</p>
                              <ul className="space-y-3 text-sm text-foreground font-light leading-relaxed">
                                <li>{index === 0 ? 'Locally sourced seasonal ingredients.' : index === 1 ? 'Slow-cooked mains with elegant sauces.' : 'Fine desserts finished with house-made creams.'}</li>
                                <li>{index === 0 ? 'Balanced flavor profiles for every starter.' : index === 1 ? 'Perfectly paired sides and herbs.' : 'Artful plating with fresh fruit accents.'}</li>
                                <li>{index === 0 ? 'Light, refreshing, and aromatic.' : index === 1 ? 'Rich, savory, and deeply satisfying.' : 'Delightful finishes for a perfect meal.'}</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
