import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Grace",
    text: "Shelbi is a super star!!! I love her work, always has me looking perfect!!! Definitely recommend going!!",
  },
  {
    name: "Ivan",
    text: "Shelbi and the 2 front desk girls are truly amazing. I have came in so many times and every time I feel so welcomed. Shelbi's work truly speaks for its self! 10/10 ❤️",
  }
];

export function Reviews() {
  return (
    <section className="bg-white py-32 px-6 md:px-12 border-y border-primary/20">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-sans font-semibold tracking-[0.2em] text-[10px] md:text-xs text-primary uppercase mb-6"
        >
          Patient Experiences
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl text-ink mb-16 text-center leading-tight"
        >
          Words from our <span className="italic">Community</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mt-12">
          {reviews.map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + (i * 0.1) }}
              className="flex flex-col items-center text-center relative bg-base/50 p-10 md:p-16 rounded-[2rem] border border-primary/5"
            >
              <Quote className="w-8 h-8 text-base mb-6" />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-serif text-xl md:text-2xl text-ink italic leading-relaxed mb-8">
                "{review.text}"
              </p>
              <div className="h-px w-12 bg-primary/30 mb-4"></div>
              <p className="font-sans uppercase tracking-widest text-xs font-semibold text-primary">
                {review.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
