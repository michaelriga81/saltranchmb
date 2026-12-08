import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { BOOKING_URL, PHONE_DISPLAY, PHONE_HREF } from "../data/promotions";

const GOLD = "#b09977";

// Same questions as shelbiaestheticswellness.com/about/faq
const faqs: { category: string; questions: { question: string; answer: string }[] }[] = [
  {
    category: "Appointments & Booking",
    questions: [
      { question: "How do I book an appointment?", answer: "You can book an appointment directly through our online booking portal linked in the navigation bar. Alternatively, you can call our office during business hours." },
      { question: "What is your cancellation policy?", answer: "We require at least 24 hours' notice for cancellations or rescheduling. Cancellations made within 24 hours of the appointment time may be subject to a cancellation fee." },
      { question: "Do you require a deposit?", answer: "Yes, a deposit is required to secure your appointment time. This deposit will be applied toward your treatment cost on the day of your visit." },
    ],
  },
  {
    category: "Treatments & Services",
    questions: [
      { question: "Do I need a consultation before my treatment?", answer: "For most new patients, we highly recommend a consultation. This allows us to assess your skin, discuss your goals, and create a personalized treatment plan tailored to your needs." },
      { question: "How long do dermal fillers last?", answer: "The longevity of dermal fillers varies depending on the type of filler used and the area treated. Generally, results can last anywhere from 6 to 18 months." },
      { question: "Is there downtime after a chemical peel?", answer: "Downtime depends on the depth of the peel. Light peels may cause little to no peeling, while deeper peels can result in 3-7 days of flaking and redness. Your provider will give you detailed aftercare instructions." },
    ],
  },
  {
    category: "Pre & Post Care",
    questions: [
      { question: "Can I wear makeup after my appointment?", answer: "It is generally recommended to avoid wearing makeup for at least 24 hours after most facial treatments and injectables to allow your skin to heal and prevent infection." },
      { question: "What should I avoid before my injectable appointment?", answer: "To minimize bruising, we recommend avoiding blood-thinning medications and supplements (such as aspirin, ibuprofen, fish oil, and vitamin E) for a few days prior to your appointment, unless prescribed by a doctor. Alcohol should also be avoided for 24 hours before treatment." },
    ],
  },
];

export function FAQPage() {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const prev = document.title;
    document.title = "FAQ | The Salt Ranch Med Spa";
    // FAQ structured data for Google rich results
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.flatMap((c) =>
        c.questions.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } }))
      ),
    });
    document.head.appendChild(script);
    return () => { document.title = prev; script.remove(); };
  }, []);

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
