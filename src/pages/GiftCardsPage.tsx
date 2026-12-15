import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Gift, ArrowRight } from "lucide-react";
import { GIFT_CARD_URL, PHONE_DISPLAY, PHONE_HREF, formatPrice, giftCardSpecials } from "../data/promotions";

export function GiftCardsPage() {
  return (
    <main className="w-full bg-[#f8f7f5] pt-36 pb-24 md:pt-44 md:pb-32 px-6 md:px-12 min-h-screen">
      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="font-sans font-semibold tracking-[0.2em] text-[10px] md:text-xs text-[#b09977] uppercase mb-4 inline-flex items-center gap-2">
            <Gift className="w-4 h-4" /> Holiday Gift Card Specials
          </span>
          <h1 className="font-serif text-5xl md:text-6xl text-primary mb-6 leading-tight">
            Give More This <span className="italic text-[#b09977]">Season</span>
          </h1>
          <p className="text-ink font-light leading-relaxed text-lg">
            Our holiday gift cards come with bonus value built in. Pay less, give more, and let them choose
            any treatment or product at The Salt Ranch.
          </p>
        </motion.div>

        {/* Gift card specials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {giftCardSpecials.map((card, i) => (
            <motion.article
              key={card.price}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.12 }}
              className="group flex flex-col bg-white rounded-[2rem] p-5 shadow-[0_20px_60px_-30px_rgba(26,30,29,0.35)] border border-primary/5"
            >
              <div className="overflow-hidden rounded-[1.25rem] aspect-[876/565] bg-[#7a1c1c]">
                <img
                  src={card.image}
                  alt={`${formatPrice(card.price)} holiday gift card, a ${formatPrice(card.value)} value`}
                  width={876}
                  height={565}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-end justify-between gap-4 px-2 pt-6">
                <div>
                  <h2 className="font-serif text-3xl text-primary">{formatPrice(card.price)} Gift Card</h2>
                  <p className="text-ink/70 text-sm font-light mt-1">A {formatPrice(card.value)} value</p>
                </div>
                <span className="shrink-0 rounded-full bg-[#b09977]/15 text-[#8a7556] text-[10px] font-sans font-semibold tracking-[0.15em] uppercase px-3 py-1.5">
                  +{formatPrice(card.value - card.price)} free
                </span>
              </div>
              <a
                href={GIFT_CARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 bg-primary text-white font-sans text-[11px] font-semibold tracking-[0.2em] uppercase px-6 py-4 hover:bg-[#b09977] transition-colors text-center flex items-center justify-center gap-3"
              >
                Buy This Gift Card <ArrowRight className="w-4 h-4" />
              </a>
            </motion.article>
          ))}
        </div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center border-t border-primary/10 pt-16"
        >
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-primary mb-4">
              Digital <span className="italic text-[#b09977]">Gift Cards</span>
            </h2>
            <p className="text-ink font-light leading-relaxed mb-4">
              Whether for the holidays, a birthday, or a simple gesture of appreciation, a gift card offers the
              ultimate luxury: the choice of premier aesthetic treatments and wellness procedures.
            </p>
            <p className="text-ink/80 text-sm font-light">
              Gift cards are delivered by email with instructions to redeem them at checkout or in-clinic, with no
              additional processing fees. Prefer to buy by phone? Call{" "}
              <a href={PHONE_HREF} className="text-primary underline underline-offset-4">{PHONE_DISPLAY}</a>.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <a
              href={GIFT_CARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white font-sans text-xs font-semibold tracking-widest uppercase px-8 py-5 hover:bg-ink transition-all text-center flex items-center justify-center gap-3 w-full group"
            >
              Purchase E-Gift Card <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <Link
              to="/services"
              className="text-primary border border-primary/20 text-center font-sans text-xs font-semibold tracking-widest uppercase px-8 py-5 hover:bg-primary/5 transition-all w-full"
            >
              Explore Our Treatments
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
