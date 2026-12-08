import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Gift, ArrowRight } from "lucide-react";

export function GiftCardsPage() {
  return (
    <main className="w-full bg-[#f8f7f5] pt-32 pb-24 md:pt-40 md:pb-32 px-6 md:px-12 min-h-screen flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        
        {/* Visual Component */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative order-2 lg:order-1"
        >
          <div className="aspect-[4/3] w-full rounded-[2rem] overflow-hidden relative shadow-2xl">
            <img 
              src="https://img.freepik.com/free-vector/realistic-pink-background-product-presentation-vector-illustration-light-peach-color-empty-space-with-satin-texture-fashion-studio-interior-design-cosmetics-beauty-services-banner-template_107791-21248.jpg?semt=ais_hybrid&w=740&q=80" 
              alt="Shelbi Aesthetics Gift Card" 
              className="w-full h-full object-cover"
            />
            {/* Overlay card design */}
            <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px] flex items-center justify-center p-8">
              <div className="w-full max-w-sm aspect-[1.6] bg-primary/95 backdrop-blur-md rounded-2xl border border-white/20 p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#b09977]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="flex justify-between items-start z-10">
                  <h3 className="font-serif text-2xl text-white tracking-widest uppercase">The Salt <br/>Ranch</h3>
                  <Gift className="w-6 h-6 text-[#b09977]" />
                </div>
                <div className="z-10">
                  <p className="text-[9px] tracking-[0.2em] font-sans uppercase text-white/60 mb-1">Gift Card</p>
                  <p className="text-white/90 text-xs font-light">The gift of premier aesthetics.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content Component */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col order-1 lg:order-2"
        >
          <span className="font-sans font-semibold tracking-[0.2em] text-[10px] md:text-xs text-[#b09977] uppercase mb-4 block">
            Give The Gift of Glow
          </span>
          <h1 className="font-serif text-5xl md:text-6xl text-primary mb-6 leading-tight">
            Digital <span className="italic text-[#b09977]">Gift Cards</span>
          </h1>
          
          <p className="text-ink font-light leading-relaxed mb-8 text-lg max-w-md">
            Whether for a birthday, anniversary, or a simple gesture of appreciation, a Shelbi Aesthetics digital gift card offers the ultimate luxury: the choice of premier aesthetic treatments and wellness procedures.
          </p>

          <p className="text-ink/80 text-sm font-light mb-8 max-w-md">
            Gift Cards are delivered instantly by email and contain instructions to redeem them at checkout or in-clinic. Our gift cards have no additional processing fees.
          </p>

          <div className="flex flex-col gap-4 max-w-md">
            <a 
              href="https://www.shelbiaestheticswellness.com/shop/gift-cards" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary text-white font-sans text-xs font-semibold tracking-widest uppercase px-8 py-5 hover:bg-ink transition-all text-center flex items-center justify-center gap-3 w-full group"
            >
              Purchase E-Gift Card <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <Link 
              to="/about" 
              className="text-primary border border-primary/20 text-center font-sans text-xs font-semibold tracking-widest uppercase px-8 py-5 hover:bg-primary/5 transition-all w-full"
            >
              Learn About Our Services
            </Link>
          </div>
        </motion.div>

      </div>
    </main>
  );
}
