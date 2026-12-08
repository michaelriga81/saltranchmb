import { motion } from "motion/react";

const specials = [
  {
    image: "/8B25A2A9-DFDE-4301-B345-A30F2E7669B8.PNG",
    alt: "Special 1",
  },
  {
    image: "/Lucky 20 TOX Event.png",
    alt: "Special 2",
  }
];

export function Specials() {
  return (
    <section className="w-full bg-white">
      <div className="py-24 md:py-32 w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-16">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-sans font-semibold tracking-[0.2em] text-[10px] md:text-xs text-primary uppercase mb-4"
        >
          Exclusive Offers
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl text-primary"
        >
          Current <span className="italic">Specials</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 w-full">
        {specials.map((special, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + (i * 0.1) }}
            className="w-full relative shadow-xl overflow-hidden rounded-[3rem]"
          >
            <div className="w-full aspect-[4/5] sm:aspect-[4/5] bg-white border border-primary/5 group relative">
              <img 
                src={special.image} 
                alt={special.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
    </section>
  );
}
