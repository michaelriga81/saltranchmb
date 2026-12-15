import { motion } from "motion/react";
import { Check, Gift, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  BOOKING_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  PROMO_MONTH,
  glowExperience,
  laserSpecials,
  laserBonus,
  promoFinePrint,
  giftCardSpecials,
  formatPrice,
} from "../data/promotions";

const GOLD = "#b09977";

export function DecemberSpecials({ asPage = false }: { asPage?: boolean }) {
  const Heading = asPage ? motion.h1 : motion.h2;

  return (
    <section id="specials" className="w-full bg-primary text-white relative overflow-hidden">
      {/* soft gold glow */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-[32rem] h-[32rem] rounded-full bg-[#b09977]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 w-[28rem] h-[28rem] rounded-full bg-white/5 blur-3xl" />

      <div className={`relative w-full max-w-7xl mx-auto px-6 md:px-12 ${asPage ? "pt-48 pb-24 md:pt-56 md:pb-32" : "py-24 md:py-32"}`}>
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans font-semibold tracking-[0.3em] text-[10px] md:text-xs uppercase mb-4"
            style={{ color: GOLD }}
          >
            Exclusive Holiday Offers
          </motion.span>
          <Heading
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl text-white"
          >
            {PROMO_MONTH} <span className="italic" style={{ color: GOLD }}>Specials</span>
          </Heading>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 mt-6 text-[15px] md:text-[16px] font-light max-w-xl"
          >
            Treat your skin this season with our {PROMO_MONTH} laser specials, and take home a free ExoBlanc skincare piece.
          </motion.p>
        </div>

        {/* Glow Experience feature card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative max-w-5xl mx-auto mb-10 rounded-[3rem] border border-[#b09977]/60 bg-white/[0.06] backdrop-blur-sm p-8 md:p-14 overflow-hidden"
        >
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#b09977]/25 blur-3xl pointer-events-none" />
          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-10 items-center">
            <div className="md:col-span-2 text-center md:text-left">
              <p className="inline-flex items-center gap-2 text-[10px] md:text-[11px] tracking-[0.25em] uppercase font-semibold mb-5" style={{ color: GOLD }}>
                <Sparkles className="w-4 h-4" /> {glowExperience.eyebrow}
              </p>
              <h3 className="font-serif text-3xl md:text-4xl leading-tight mb-4">{glowExperience.name}</h3>
              <p className="font-serif text-6xl mb-2" style={{ color: GOLD }}>{formatPrice(glowExperience.price)}</p>
              <p className="font-serif italic text-lg text-white/80 mb-8">{glowExperience.tagline}</p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#b09977] border border-[#b09977] text-white font-sans font-semibold tracking-[0.2em] text-[11px] uppercase px-10 py-4 hover:bg-transparent transition-all duration-500"
              >
                Book Your Glow <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <ul className="md:col-span-3 space-y-4">
              {glowExperience.includes.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                  className="flex items-start gap-4 text-white/90 text-[15px] font-light"
                >
                  <span className="mt-0.5 w-6 h-6 shrink-0 rounded-full border border-[#b09977]/60 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5" style={{ color: GOLD }} />
                  </span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Laser specials menu */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto rounded-[3rem] border border-white/15 bg-white/[0.04] p-8 md:p-14"
        >
          <p className="text-center font-sans font-semibold tracking-[0.25em] text-[10px] md:text-[11px] uppercase mb-8" style={{ color: GOLD }}>
            {PROMO_MONTH} Laser Specials
          </p>
          <ul className="divide-y divide-white/10">
            {laserSpecials.map((s, i) => (
              <motion.li
                key={s.name}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.08 * i }}
                className="flex items-baseline justify-between gap-6 py-5"
              >
                <div>
                  <h3 className="font-serif text-2xl md:text-[1.7rem] text-white">{s.name}</h3>
                  {s.note && <p className="text-white/55 text-sm font-light mt-1">{s.note}</p>}
                </div>
                <p className="font-serif text-3xl md:text-4xl shrink-0" style={{ color: GOLD }}>{formatPrice(s.price)}</p>
              </motion.li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-5 rounded-[2rem] border border-[#b09977]/50 bg-[#b09977]/10 p-6">
            <Gift className="w-8 h-8 shrink-0" style={{ color: GOLD }} />
            <div>
              <p className="font-sans font-semibold tracking-wide">{laserBonus.title}</p>
              <p className="text-white/75 text-sm font-light">{laserBonus.detail}</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center text-center gap-4">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary font-sans font-semibold tracking-[0.2em] text-[11px] uppercase px-12 py-5 hover:bg-[#b09977] hover:text-white transition-all duration-500"
            >
              Book Your Appointment
            </a>
            <p className="text-white/70 text-sm font-light">
              Or call <a href={PHONE_HREF} className="underline underline-offset-4 hover:text-white" style={{ color: GOLD }}>{PHONE_DISPLAY}</a>
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <div className="text-center mb-8">
            <p className="font-sans font-semibold tracking-[0.25em] text-[10px] uppercase mb-3" style={{ color: GOLD }}>Holiday Gift Cards</p>
            <h3 className="font-serif text-3xl md:text-4xl text-white">Give More This <span className="italic" style={{ color: GOLD }}>Season</span></h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {giftCardSpecials.map((card) => (
              <Link
                key={card.price}
                to="/shop/gift-cards"
                className="group block rounded-2xl overflow-hidden border border-white/10 bg-white/5 hover:border-[#b09977]/60 transition-colors"
              >
                <img
                  src={card.image}
                  alt={`${formatPrice(card.price)} holiday gift card, a ${formatPrice(card.value)} value`}
                  width={876}
                  height={565}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[876/565] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <p className="px-4 py-3 text-center text-sm font-light text-white/80">
                  {formatPrice(card.price)} for a <span style={{ color: GOLD }}>{formatPrice(card.value)} value</span>
                </p>
              </Link>
            ))}
          </div>
        </motion.div>

        <p className="text-center text-white/45 text-xs font-light mt-10 max-w-xl mx-auto">{promoFinePrint}</p>

        {!asPage && (
          <div className="mt-8 text-center">
            <Link to="/monthly-promotions" className="text-[10px] uppercase tracking-[0.2em] text-white/70 hover:text-white underline underline-offset-4">
              View all specials
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
