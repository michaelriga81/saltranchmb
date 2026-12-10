import { motion } from "motion/react";

export function About() {
  return (
    <section id="about" className="w-full bg-white">
      <div className="py-24 md:py-32 flex flex-col lg:flex-row max-w-7xl mx-auto px-6 md:px-12 gap-12 lg:gap-16 items-center">
      <div className="w-full lg:w-1/2 relative lg:pr-0">
        <div className="grid grid-cols-2 gap-4">
          {/* Main Hero Shot */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full col-span-2 aspect-[4/3] rounded-[3rem] md:rounded-[4rem] rounded-tr-none overflow-hidden relative shadow-lg"
          >
            <img loading="lazy" decoding="async" 
              src="https://images.squarespace-cdn.com/content/v1/67141a9fdec1dd7fbddf6468/d5dc2b63-8fb9-457c-8b98-d247e6239419/Screen+Shot+2024-10-19+at+3.35.16+PM.png" 
              alt="The Salt Ranch Facility" 
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-[1.5s]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          {/* Secondary Shots */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1 }}
            className="w-full aspect-square rounded-[2rem] md:rounded-[3rem] overflow-hidden relative shadow-md"
          >
            <img loading="lazy" decoding="async" 
              src="https://images.squarespace-cdn.com/content/v1/67141a9fdec1dd7fbddf6468/b7084780-69a4-4c48-9a6a-409d30ed8b06/Screen+Shot+2024-10-19+at+4.38.43+PM.png" 
              alt="The Salt Ranch Interior" 
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-[1.5s]"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full aspect-square rounded-[2rem] md:rounded-[3rem] overflow-hidden relative shadow-md"
          >
            <img loading="lazy" decoding="async" 
              src="https://storage.googleapis.com/clients-ai-studio/Shelbi%20Aesthetics/304C2C4D-2078-4749-879A-EBA7D98530D3.PNG" 
              alt="Shelbi, Clinical Director" 
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-[1.5s]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
      
      <div className="w-full lg:w-1/2 flex flex-col justify-center lg:py-12">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-sans font-semibold tracking-[0.2em] text-[10px] md:text-xs text-primary uppercase mb-6 relative pl-12"
        >
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-px bg-primary"></span>
          About Us
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif text-4xl lg:text-5xl text-primary mb-8 leading-tight"
        >
          Elevating Beauty in <span className="italic text-ink">Mont Belvieu, TX</span>
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-ink font-light text-[15px] leading-loose space-y-6"
        >
           <p>
            Welcome to The Salt Ranch by Shelbi Aesthetics, Mont Belvieu's premier destination for advanced skincare, anti-aging treatments, and holistic wellness. Our mission is to provide personalized, results-driven care in a luxurious and welcoming environment.
          </p>
          <p>
            Led by experienced professionals, we specialize in a comprehensive suite of services including injectables, state-of-the-art laser therapies, and innovative wellness solutions like exosome treatments.
          </p>
          <p>
            We believe that true beauty radiates from within. Whether you're seeking subtle enhancements, restorative treatments, or a complete rejuvenation, our dedicated team is here to guide you on your aesthetic journey.
          </p>
          
          <div className="pt-8 flex flex-col items-start border-t border-primary/20 mt-8">
            <p className="font-sans text-[10px] tracking-[0.2em] uppercase font-semibold text-primary">Shelbi Weatherly — Founder & Lead Injector</p>
          </div>
        </motion.div>
      </div>
      </div>
    </section>
  );
}
