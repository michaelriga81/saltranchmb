import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryCategories } from "../data/gallery";
import { BOOKING_URL } from "../data/promotions";

const GOLD = "#b09977";

export function GalleryPage() {
  const [active, setActive] = useState<string>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    const prev = document.title;
    document.title = "Before & After Gallery | The Salt Ranch Med Spa";
    return () => { document.title = prev; };
  }, []);

  const tabs = ["All", ...galleryCategories.map((c) => c.name)];
  const images = galleryCategories
    .filter((c) => active === "All" || c.name === active)
    .flatMap((c) => c.images.map((src) => ({ src, category: c.name })));

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, images.length]);

  return (
    <main className="w-full bg-[#f8f7f5] min-h-screen">
      <section className="pt-48 pb-12 md:pt-56 px-6 md:px-12 text-center">
        <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="font-sans font-semibold tracking-[0.3em] text-[10px] md:text-xs uppercase mb-4 block" style={{ color: GOLD }}>
          Real Results
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl text-primary">
          Before & <span className="italic">After</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="text-ink/60 mt-6 text-[15px] md:text-[16px] font-light max-w-xl mx-auto">
          Natural, refined results from our team. Tap any photo to view it larger.
        </motion.p>
      </section>

      {/* Filter tabs */}
      <div className="px-6 md:px-12 mb-12 flex flex-wrap justify-center gap-3">
        {tabs.map((t) => (
          <button key={t} onClick={() => setActive(t)}
            className={`font-sans text-[10px] md:text-[11px] tracking-[0.2em] uppercase font-semibold px-6 py-3 rounded-full border transition-all duration-300 ${
              active === t ? "bg-primary text-white border-primary" : "bg-white text-primary border-primary/15 hover:border-primary"}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Grid */}
      <section className="px-6 md:px-12 pb-24">
        <motion.div layout className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {images.map((img, i) => (
              <motion.button layout key={img.src}
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightbox(i)}
                className="group relative aspect-square overflow-hidden rounded-[2rem] bg-white shadow-sm hover:shadow-xl transition-shadow">
                <img src={img.src} alt={`${img.category} before and after`} loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-4 bottom-4 bg-white/90 backdrop-blur text-primary text-[9px] tracking-[0.2em] uppercase font-semibold px-3 py-1.5 rounded-full">
                  {img.category}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="max-w-3xl mx-auto text-center mt-16">
          <p className="text-ink/50 text-xs font-light mb-8">Individual results vary. Photos are of actual patients and are shared with permission.</p>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
            className="inline-block bg-primary text-white font-sans font-semibold tracking-[0.2em] text-[11px] uppercase px-12 py-5 hover:bg-ink transition-all duration-300">
            Book Your Consultation
          </a>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && images[lightbox] && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
            <button aria-label="Close" onClick={() => setLightbox(null)} className="absolute top-5 right-5 p-3 text-white/80 hover:text-white">
              <X className="w-7 h-7" />
            </button>
            <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + images.length) % images.length); }}
              className="absolute left-2 md:left-8 p-3 text-white/70 hover:text-white">
              <ChevronLeft className="w-9 h-9" />
            </button>
            <img src={images[lightbox].src} alt={`${images[lightbox].category} before and after`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-2xl object-contain" />
            <button aria-label="Next" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % images.length); }}
              className="absolute right-2 md:right-8 p-3 text-white/70 hover:text-white">
              <ChevronRight className="w-9 h-9" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
