import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Check, Sparkles, X } from "lucide-react";
import { BOOKING_URL } from "../data/promotions";
import { membershipPlans, foreverFreshTiers, FOREVER_FRESH_INITIAL_FEE, type MembershipPlan } from "../data/memberships";

const GOLD = "#b09977";

export function MembershipPage() {
  const [open, setOpen] = useState<MembershipPlan | null>(null);

  useEffect(() => {
    const prev = document.title;
    document.title = "Memberships | The Salt Ranch Med Spa";
    return () => { document.title = prev; };
  }, []);

  return (
    <main className="w-full bg-[#f8f7f5]">
      {/* Header */}
      <section className="pt-48 pb-16 md:pt-56 px-6 md:px-12 text-center">
        <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="font-sans font-semibold tracking-[0.3em] text-[10px] md:text-xs uppercase mb-4 block" style={{ color: GOLD }}>
          Exclusive Access
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl text-primary">
          Choose Your <span className="italic">Membership</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="text-ink/60 mt-6 text-[15px] md:text-[16px] font-light max-w-xl mx-auto">
          Select a membership plan designed around your skin, wellness and beauty goals.
        </motion.p>
      </section>

      {/* Plans */}
      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {membershipPlans.map((plan, i) => (
            <motion.div key={plan.name + (plan.subtitle ?? "")}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
              className={`flex flex-col p-10 rounded-[3rem] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 ${
                plan.highlight ? "bg-primary text-white" : "bg-white text-primary border border-primary/5"}`}>
              {plan.highlight && <Sparkles className="w-6 h-6 mb-6" style={{ color: GOLD }} />}
              <h3 className={`font-serif text-3xl leading-snug mb-1 ${plan.highlight ? "text-white" : "text-primary"}`}>{plan.name}</h3>
              {plan.subtitle && (
                <p className="font-sans tracking-[0.2em] text-[10px] uppercase font-semibold" style={{ color: GOLD }}>{plan.subtitle}</p>
              )}
              <div className="flex items-baseline gap-1 mt-6 mb-1">
                <span className={`text-4xl font-light ${plan.highlight ? "text-white" : "text-ink"}`}>${plan.price}</span>
                <span className={`text-xs tracking-widest uppercase ${plan.highlight ? "text-white/60" : "text-ink/40"}`}>/ Mo</span>
              </div>
              <p className={`text-[10px] uppercase tracking-widest mb-10 ${plan.highlight ? "text-white/50" : "text-primary/50"}`}>
                {plan.fee ? `+ $${plan.fee} initial fee` : "Additional charges may apply"}
              </p>
              <div className="mt-auto flex flex-col items-center gap-4">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
                  className={`w-full font-sans font-semibold tracking-[0.2em] text-[10px] uppercase px-8 py-4 transition-all duration-300 flex items-center justify-center gap-2 ${
                    plan.highlight ? "bg-white text-primary hover:bg-base" : "bg-base text-primary hover:bg-primary hover:text-white"}`}>
                  Join Now <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <button onClick={() => setOpen(plan)}
                  className={`text-[10px] uppercase tracking-[0.1em] underline underline-offset-4 ${
                    plan.highlight ? "text-white/60 hover:text-white" : "text-primary/60 hover:text-primary"}`}>
                  Read More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Forever Fresh Club detail */}
      <section className="bg-white border-y border-primary/5 py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="font-sans font-semibold tracking-[0.3em] text-[10px] md:text-xs uppercase mb-4 block" style={{ color: GOLD }}>Our Signature Program</span>
            <h2 className="font-serif text-4xl md:text-5xl text-primary">Forever Fresh <span className="italic">Club</span></h2>
            <p className="text-ink/60 mt-5 text-[15px] font-light max-w-2xl mx-auto">
              Membership tiers with Tox, skin care savings and laser perks. Both tiers have a ${FOREVER_FRESH_INITIAL_FEE} initial fee.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {foreverFreshTiers.map((t, i) => (
              <motion.div key={t.tier} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`rounded-[3rem] p-10 md:p-12 ${i === 1 ? "bg-primary text-white" : "bg-[#f8f7f5] text-primary border border-[#b09977]/40"}`}>
                <p className="text-[10px] tracking-[0.25em] uppercase font-semibold mb-3" style={{ color: GOLD }}>+ ${FOREVER_FRESH_INITIAL_FEE} initial fee</p>
                <h3 className={`font-serif text-4xl mb-2 ${i === 1 ? "text-white" : "text-primary"}`}>{t.tier}</h3>
                <p className="mb-8">
                  <span className={`text-4xl font-light ${i === 1 ? "text-white" : "text-ink"}`}>${t.price}</span>
                  <span className={`text-xs tracking-widest uppercase ml-1 ${i === 1 ? "text-white/60" : "text-ink/40"}`}>/ Mo</span>
                </p>
                <p className={`text-[10px] font-semibold tracking-[0.2em] uppercase mb-4 ${i === 1 ? "text-white/70" : "text-primary/70"}`}>Membership Perks</p>
                <ul className="space-y-4">
                  {t.perks.map((p) => (
                    <li key={p.label} className={`flex items-start gap-3 text-sm font-light ${i === 1 ? "text-white/90" : "text-ink/80"}`}>
                      <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: GOLD }} />
                      <span>
                        <span className="font-semibold">{p.label}:</span> {p.text}
                        {p.note && <span className={`block text-xs mt-0.5 ${i === 1 ? "text-white/55" : "text-ink/50"}`}>{p.note}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Beauty Bank note */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center rounded-[3rem] border border-[#b09977]/30 bg-white p-10 md:p-14">
          <p className="font-serif text-2xl md:text-3xl text-primary mb-4">
            Your monthly credit may be used immediately <span className="italic">or</span> banked & applied towards future visits.
          </p>
          <p className="text-ink/70 font-light leading-relaxed">
            Our Beauty Bank is uniquely structured to provide flexibility as you bank monthly credits for bigger procedures, or use them as often as you choose for more frequent treatments or products. How you use your membership is entirely up to you!
          </p>
          <p className="mt-8 text-[10px] uppercase tracking-[0.2em] font-semibold text-primary/70">* Memberships are non-refundable</p>
        </div>
      </section>

      {/* Read more modal */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[2rem] p-8 md:p-10 max-w-lg w-full shadow-2xl relative max-h-[80vh] overflow-y-auto">
              <button onClick={() => setOpen(null)} aria-label="Close" className="absolute top-5 right-5 p-2 hover:bg-base rounded-full">
                <X className="w-5 h-5 text-primary" />
              </button>
              <h3 className="font-serif text-3xl text-primary">{open.name}</h3>
              {open.subtitle && <p className="text-[10px] tracking-[0.2em] uppercase font-semibold mt-1" style={{ color: GOLD }}>{open.subtitle}</p>}
              <p className="mt-4 mb-1"><span className="text-3xl font-light text-ink">${open.price}</span><span className="text-xs uppercase tracking-widest text-ink/40 ml-1">/ Mo</span></p>
              {open.fee && <p className="text-[10px] uppercase tracking-widest text-ink/50 mb-6">+ ${open.fee} initial fee</p>}
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-primary/70 mt-6 mb-4">What's Included</h4>
              <ul className="space-y-3">
                {open.details.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-sm text-ink/80 font-light">
                    <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: GOLD }} /> <span>{d}</span>
                  </li>
                ))}
              </ul>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
                className="mt-8 w-full bg-primary text-white font-sans font-semibold tracking-[0.2em] text-[10px] uppercase px-8 py-4 hover:bg-ink transition-all flex items-center justify-center gap-2">
                Join Now <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
