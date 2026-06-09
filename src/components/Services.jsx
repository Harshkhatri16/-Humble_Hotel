import { motion } from 'framer-motion';

export default function Services() {
  const services = [
    { title: "Conference Facility", desc: "A designed room for meetings and semi-formal discussions. Insight and haste to the business of decision-making." },
    { title: "Banquets & Weddings", desc: "Royal ambience providing an ideal backdrop for your celebrations. Seamless rituals leaving guests amazed." },
    { title: "Board Room", desc: "Host your upcoming business meeting in our well-equipped boardroom. Ideal for presentations." },
    { title: "Swimming Pool", desc: "Offering an unrivalled comfort, adding extra beauty and adventure to this place." }
  ];

  return (
    <section className="py-32 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <span className="text-primary tracking-[0.2em] uppercase text-sm font-semibold block mb-4">Amenities</span>
          <h2 className="text-4xl md:text-6xl font-serif text-background mb-8">Feast, Celebration, <span className="italic opacity-70">Indulgence</span></h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((svc, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="border border-background/20 rounded-3xl p-10 hover:bg-background/10 transition-colors cursor-pointer group hover:border-primary"
            >
              <h4 className="text-2xl font-serif mb-4 group-hover:text-primary transition-colors">{svc.title}</h4>
              <p className="text-background/60 font-light text-sm leading-relaxed">{svc.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
