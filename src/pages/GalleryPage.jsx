import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const sections = [
  {
    id: 'rooms',
    num: '01',
    title: 'Rooms & Suites',
    description: 'Experience uncompromised luxury featuring hand-crafted furniture, panoramic window views, and serene private baths.',
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=90',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'dining',
    num: '02',
    title: 'Fine Dining',
    description: 'Indulge in a candle-lit culinary journey prepared by master chefs in our Grand Salon.',
    images: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=90',
      'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'kitchen',
    num: '03',
    title: 'The Kitchen',
    description: 'Our state-of-the-art culinary studio where world-class techniques meet organic local ingredients.',
    images: [
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=90',
      'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'garden',
    num: '04',
    title: 'Botanical Gardens',
    description: 'Stroll through manicured pathways of tropical flora and unwind at our poolside oasis.',
    images: [
      'https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=1200&q=90',
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'parties',
    num: '05',
    title: 'Parties & Events',
    description: 'Celebrate life\'s milestones in our grand ballroom with bespoke ambient lighting.',
    images: [
      'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=90',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80'
    ]
  }
];

export default function GalleryPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [lightboxSection, setLightboxSection] = useState(null);
  const sectionRefs = useRef([]);

  // Scroll-based active section tracking
  useEffect(() => {
    if (lightboxOpen) return;

    const observerOptions = {
      root: null,
      rootMargin: '-35% 0px -40% 0px',
      threshold: 0.1
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute('data-index'), 10);
          if (!isNaN(index)) {
            setActiveIdx(index);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      sectionRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [lightboxOpen]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [lightboxOpen]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxOpen || !lightboxSection) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setLightboxIdx((p) => (p + 1) % lightboxSection.images.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((p) => (p - 1 + lightboxSection.images.length) % lightboxSection.images.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen, lightboxSection]);

  const activeSection = sections[activeIdx];

  const openLightbox = (sec, imgIdx = 0) => {
    setLightboxSection(sec);
    setLightboxIdx(imgIdx);
    setLightboxOpen(true);
  };

  // Parallax for hero
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <div className="bg-background relative">

      {/* ── Hero Banner ── */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden bg-black">
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <img
            src="https://www.humblehotelresort.com/wp-content/uploads/2025/05/banner-3-1620x548.jpg"
            alt="Humble Resort Gallery"
            className="w-full h-full object-cover opacity-50"
          />
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-primary font-sans tracking-[0.3em] uppercase text-sm mb-6 drop-shadow-md"
          >
            Explore Our Spaces
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-6xl md:text-8xl font-serif text-white mb-6 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
          >
            Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-white/80 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md"
          >
            A visual journey through luxury — from opulent suites to lush gardens, every corner tells a story.
          </motion.p>
        </motion.div>
      </section>

      {/* ── Gallery Content ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 md:py-20 flex flex-col md:flex-row gap-10 md:gap-14">

        {/* ── Left Side: Sticky sidebar — compact to fit one screen ── */}
        <div className="w-full md:w-[320px] lg:w-[360px] shrink-0">
          <div className="md:sticky md:top-24 flex flex-col gap-0 py-4" style={{ maxHeight: 'calc(100vh - 120px)' }}>

            {/* Section title & description — animated on scroll */}
            <div className="flex-shrink-0">
              {/* Index indicator */}
              <div className="flex items-center gap-3 mb-4 text-primary font-sans tracking-[0.3em] font-bold text-xs uppercase">
                <span>{activeSection.num}</span>
                <span className="h-[1px] w-6 bg-primary" />
                <span className="text-muted-foreground">05</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSection.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <div className="min-h-[8rem] max-w-[320px]">
                    <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-serif text-foreground font-normal tracking-[0.035em] uppercase leading-tight mb-3">
                      {activeSection.title}
                    </h1>
                    <p className="text-muted-foreground text-[13px] font-light leading-relaxed mb-4 max-w-[300px]">
                      {activeSection.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* View All CTA */}
              <button
                onClick={() => openLightbox(activeSection, 0)}
                className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-primary hover:text-foreground transition-colors cursor-pointer focus:outline-none mb-6"
              >
                <span className="h-[1.5px] w-5 bg-primary" />
                View All Images
              </button>
            </div>

            {/* Divider */}
            <div className="h-[1px] bg-border/40 mb-4" />

            {/* Section Navigation — compact spacing */}
            <div className="flex-shrink-0">
              <span className="text-[9px] tracking-[0.25em] font-bold text-muted-foreground/50 uppercase block mb-3">
                Sections
              </span>
              <div className="flex flex-col gap-2">
                {sections.map((sec, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={sec.id}
                      onClick={() => {
                        setActiveIdx(idx);
                        sectionRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none py-1"
                    >
                      {/* Line indicator */}
                      <div className="flex items-center w-7 shrink-0">
                        <motion.div
                          className={`h-[1.5px] ${isActive ? 'bg-primary' : 'bg-muted-foreground/25 group-hover:bg-muted-foreground/50'}`}
                          animate={{ width: isActive ? 28 : 14 }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                      {/* Label */}
                      <span className={`text-[10px] tracking-[0.15em] uppercase font-semibold transition-all duration-300 ${
                        isActive ? 'text-primary' : 'text-muted-foreground/35 group-hover:text-foreground/70'
                      }`}>
                        {sec.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ── Right Side: Scrollable Images ── */}
        <div className="flex-1 space-y-20 md:space-y-28">
          {sections.map((sec, idx) => (
            <div
              key={sec.id}
              ref={(el) => (sectionRefs.current[idx] = el)}
              data-index={idx}
              className="scroll-mt-28"
            >
              {/* Featured image */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.6 }}
                onClick={() => openLightbox(sec, 0)}
                className="relative overflow-hidden border border-border/20 cursor-pointer aspect-[3/2] w-full group mb-4"
              >
                <img
                  src={sec.images[0]}
                  alt={sec.title}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <span className="text-white text-xs font-bold uppercase tracking-[0.3em] border border-white/20 px-6 py-3 bg-black/25 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Open Gallery
                  </span>
                </div>
              </motion.div>

              {/* Thumbnail grid */}
              <div className="grid grid-cols-3 gap-3">
                {sec.images.slice(1, 4).map((img, imgIdx) => (
                  <motion.div
                    key={imgIdx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: imgIdx * 0.08 }}
                    onClick={() => openLightbox(sec, imgIdx + 1)}
                    className="aspect-[4/3] overflow-hidden border border-border/10 cursor-pointer group relative"
                  >
                    <img
                      src={img}
                      alt={`${sec.title} ${imgIdx + 2}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <ZoomIn className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    {/* Show "+X more" on the last visible thumbnail if there are more images */}
                    {imgIdx === 2 && sec.images.length > 4 && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="text-white text-sm font-bold tracking-wider">+{sec.images.length - 4} more</span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxOpen && lightboxSection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[10000] bg-black/95 backdrop-blur-xl flex items-center justify-center select-none"
            onClick={() => setLightboxOpen(false)}
          >
            {/* Close */}
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-5 right-5 md:top-8 md:right-8 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Section info */}
            <div className="absolute top-5 left-5 md:top-8 md:left-8 z-10">
              <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.25em]">
                {lightboxSection.title}
              </span>
              <div className="text-white/60 text-xs font-bold tracking-wider mt-1">
                {lightboxIdx + 1} / {lightboxSection.images.length}
              </div>
            </div>

            {/* Prev */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((p) => (p - 1 + lightboxSection.images.length) % lightboxSection.images.length);
              }}
              className="absolute left-3 md:left-8 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer focus:outline-none"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Next */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((p) => (p + 1) % lightboxSection.images.length);
              }}
              className="absolute right-3 md:right-8 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer focus:outline-none"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Main image */}
            <AnimatePresence mode="wait">
              <motion.img
                key={lightboxIdx}
                src={lightboxSection.images[lightboxIdx]}
                alt={`${lightboxSection.title} ${lightboxIdx + 1}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="max-h-[75vh] max-w-[85vw] md:max-w-[70vw] object-contain shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>

            {/* Thumbnail strip */}
            <div className="absolute bottom-5 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {lightboxSection.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx(idx);
                  }}
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-sm overflow-hidden border-2 transition-all duration-300 cursor-pointer focus:outline-none ${
                    idx === lightboxIdx
                      ? 'border-white shadow-lg scale-110'
                      : 'border-white/20 hover:border-white/50 opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
