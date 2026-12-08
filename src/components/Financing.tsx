import { motion } from "motion/react";
import { Check } from "lucide-react";

export function Financing() {
  return (
    <section className="bg-primary py-32 px-6 md:px-12 overflow-hidden border-y border-primary/20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        
        <div className="w-full lg:w-1/2 flex flex-col text-left">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans font-semibold tracking-[0.2em] text-[10px] md:text-xs text-[#b09977] uppercase mb-4"
          >
            Financing Options
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-6xl text-white mb-6 leading-tight"
          >
            Beauty on <br/><span className="italic">Your Terms</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-base md:text-lg font-light leading-relaxed mb-8 max-w-lg"
          >
            We believe that everyone deserves to feel confident and beautiful. That's why we offer flexible financing options to make your aesthetic goals a reality without the stress of upfront costs.
          </motion.p>
          
          <motion.ul 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-4 text-white/80 font-light text-[15px]"
          >
            {[
              "0% interest options available for qualified patients",
              "Flexible monthly payment plans",
              "Quick and easy application process",
              "No hidden fees or prepayment penalties",
            ].map((item, i) => (
               <li key={i} className="flex items-center gap-3">
                 <div className="bg-[#b09977]/20 p-1 rounded-full"><Check className="w-3 h-3 text-[#b09977]" /></div>
                 <span>{item}</span>
               </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mt-12"
          >
            <button className="bg-white text-primary rounded-none font-sans font-semibold tracking-[0.2em] text-[11px] uppercase px-8 py-4 hover:bg-[#b09977] hover:text-white transition-colors">
              Apply Now
            </button>
            <button className="bg-transparent border border-white/30 rounded-none text-white font-sans font-semibold tracking-[0.2em] text-[11px] uppercase px-8 py-4 hover:bg-white hover:text-primary transition-colors">
              Learn More
            </button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="w-full lg:w-1/2"
        >
          <div className="bg-[#f8f7f5] p-10 md:p-14 border border-white/10 relative rounded-[3rem] rounded-tr-none shadow-2xl">
            
            <h3 className="font-serif text-3xl mb-4 text-primary">Cherry, CareCredit, <br/>Alle & Aspire</h3>
            <p className="text-ink/80 font-light leading-relaxed mb-8 text-[15px]">
              We partner with leading healthcare financing providers like Cherry, CareCredit, Alle, and Aspire to offer you the best possible terms. Get approved in minutes and start your treatment today.
            </p>

            <div className="border-t border-primary/10 pt-8 mt-8">
              <p className="font-serif italic text-xl text-[#b09977] mb-4 leading-relaxed">
                "The financing process was so simple and allowed me to get the full treatment plan I wanted right away."
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
