import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { membershipPlans } from "../data/memberships";

const memberships = membershipPlans;

export function Memberships() {
  return (
    <section id="memberships" className="w-full bg-[#f8f7f5] border-b border-primary/5">
      <div className="py-24 md:py-32 w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-16">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-sans font-semibold tracking-[0.2em] text-[10px] md:text-xs text-primary uppercase mb-4"
        >
          Exclusive Access
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl text-primary"
        >
          Curated <span className="italic">Memberships</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-ink/60 mt-6 text-[15px] font-light max-w-lg"
        >
          Elevate your aesthetic journey. Select a tier designed perfectly for your unique skin and wellness goals.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {memberships.map((plan, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 * (i % 3) }}
            className={`w-full relative flex flex-col justify-between p-10 md:p-12 rounded-[3rem] transition-all duration-500 hover:-translate-y-2 shadow-sm hover:shadow-xl overflow-hidden group ${
              plan.highlight 
                ? "bg-primary text-white shadow-primary/20" 
                : "bg-white text-primary border border-primary/5 shadow-black/5"
            }`}
          >
            {/* Soft background shape for aesthetics */}
            {plan.highlight && (
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full -z-0"></div>
            )}
            
            <div className="relative z-10">
              {plan.highlight && <Sparkles className="w-6 h-6 text-[#b09977] mb-6 opacity-80" />}
              <h3 className={`font-serif text-3xl leading-snug mb-2 ${plan.highlight ? 'text-white' : 'text-primary'}`}>
                {plan.name}
              </h3>
              {plan.subtitle && (
                <p className={`font-sans tracking-[0.15em] text-[10px] uppercase font-semibold mb-2 ${plan.highlight ? 'text-white/70' : 'text-primary/60'}`}>
                  {plan.subtitle}
                </p>
              )}
              
              <div className="flex items-baseline gap-1 mt-6 mb-2">
                <span className={`text-4xl font-light tracking-tight ${plan.highlight ? 'text-white' : 'text-ink'}`}>${plan.price}</span>
                <span className={`text-xs tracking-widest uppercase ${plan.highlight ? 'text-white/60' : 'text-ink/40'}`}>/ Mo</span>
              </div>
              <p className={`text-[10px] uppercase tracking-widest mb-10 ${plan.highlight ? 'text-white/50' : 'text-primary/40'}`}>
                {plan.fee ? `+ $${plan.fee} initial fee` : "Additional charges may apply"}
              </p>
            </div>
            
            <div className="relative z-10 w-full flex flex-col items-center gap-4 mt-auto">
              <Link to="/membership"
                className={`w-full rounded-none font-sans font-semibold tracking-[0.2em] text-[10px] uppercase px-8 py-4 transition-all duration-300 flex items-center justify-center gap-2 ${
                  plan.highlight
                    ? "bg-white text-primary hover:bg-[#E5E3DC]"
                    : "bg-base text-primary hover:bg-primary hover:text-white"
                }`}
              >
                Join Now <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link to="/membership"
                className={`text-[10px] uppercase tracking-[0.1em] underline underline-offset-4 transition-colors ${
                  plan.highlight ? "text-white/60 hover:text-white" : "text-primary/60 hover:text-primary"
                }`}
              >
                Read More
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
     </div>
    </section>
  );
}
