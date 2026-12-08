import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { BOOKING_URL, PHONE_DISPLAY, PHONE_HREF } from "../data/promotions";
import { faqs } from "../data/faqs";

const GOLD = "#b09977";



export function FAQPage() {
  const [open, setOpen] = useState<string | null>(null);


  return (
    <main className="w-full bg-[#f8f7f5] min-h-screen">
      <section className="pt-48 pb-16 md:pt-56 px-6 md:px-12 text-center">
        <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="font-sans font-semibold tracking-[0.3em] text-[10px] md:text-xs uppercase mb-4 block" style={{ color: GOLD }}>
          Questions & Answers
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl text-primary">
          Frequently Asked <span className="italic">Questions</span>
        </motion.h1>
      </section>

      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-3xl mx-auto space-y-14">
          {faqs.map((cat) => (
            <div key={cat.category}>
              <h2 className="font-serif text-3xl text-primary mb-6">{cat.category}</h2>
              <div className="divide-y divide-primary/10 border-y border-primary/10">
                {cat.questions.map((q) => {
                  const isOpen = open === q.question;
                  return (
                    <div key={q.question}>
                      <button onClick={() => setOpen(isOpen ? null : q.question)} aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-6 py-6 text-left group">
                        <span className="font-sans text-[15px] md:text-[16px] text-ink group-hover:text-primary transition-colors">{q.question}</span>
                        <Plus className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} style={{ color: GOLD }} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }} className="overflow-hidden">
                            <p className="pb-6 pr-10 text-ink/65 font-light leading-relaxed">{q.answer}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-20 text-center rounded-[3rem] bg-primary text-white p-10 md:p-14">
          <h2 className="font-serif text-3xl md:text-4xl mb-4">Still have <span className="italic" style={{ color: GOLD }}>questions?</span></h2>
          <p className="text-white/70 font-light mb-8">Our team is happy to help. Call us or book a complimentary consultation.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
              className="bg-[#b09977] text-white font-sans font-semibold tracking-[0.2em] text-[11px] uppercase px-10 py-4 hover:bg-white hover:text-primary transition-all duration-300">
              Book Consultation
            </a>
            <a href={PHONE_HREF}
              className="border border-white/40 text-white font-sans font-semibold tracking-[0.2em] text-[11px] uppercase px-10 py-4 hover:bg-white hover:text-primary transition-all duration-300">
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
