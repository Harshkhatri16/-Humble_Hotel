import { motion } from 'framer-motion';

export default function Rooms() {
  const rooms = [
    { title: "Suite Room", price: "4,000.00", img: "https://www.humblehotelresort.com/wp-content/uploads/2025/03/room1-new-475x475.jpg" },
    { title: "Super Delux Room", price: "4,000.00", img: "https://www.humblehotelresort.com/wp-content/uploads/2025/03/room2-new-475x475.jpg" },
    { title: "Delux Room", price: "4,000.00", img: "https://www.humblehotelresort.com/wp-content/uploads/2025/03/room3-new-475x475.jpg" },
  ];

  return (
    <section id="rooms" className="py-32 bg-secondary/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <span className="text-primary tracking-[0.2em] uppercase text-sm font-semibold block mb-4">Accommodations</span>
          <h2 className="text-5xl font-serif text-foreground">Rooms & Suites</h2>
          <div className="w-16 h-[1px] bg-primary mx-auto mt-8"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          {rooms.map((room, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="group cursor-pointer bg-background rounded-3xl overflow-hidden shadow-xl border border-border"
            >
              <div className="relative h-[300px] overflow-hidden">
                <img 
                  src={room.img} 
                  alt={room.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out" 
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-[10px] tracking-widest uppercase font-bold shadow-lg">
                  Featured
                </div>
              </div>
              <div className="p-8 text-center">
                <h4 className="text-2xl font-serif text-foreground mb-4 group-hover:text-primary transition-colors">{room.title}</h4>
                <div className="flex flex-col items-center justify-center text-muted-foreground gap-1 mb-6">
                  <span className="text-xs uppercase tracking-widest font-semibold text-primary">Price from</span>
                  <span className="text-3xl text-foreground font-serif mt-2">₹{room.price} <span className="text-sm font-sans text-muted-foreground">/ night</span></span>
                </div>
                <button className="w-full py-3 rounded-xl border-2 border-primary text-primary font-bold tracking-widest uppercase text-xs hover:bg-primary hover:text-primary-foreground transition-all">
                  Reserve Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
