import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const GOLD = "#b09977";
const EASE = [0.16, 1, 0.3, 1] as const;

// Fixed positions so server and client render the same markup.
const RAYS = [
  { left: "8%", delay: 0, dur: 7, cls: "hidden md:block" },
  { left: "22%", delay: 2.4, dur: 9, cls: "" },
  { left: "50%", delay: 4.2, dur: 8, cls: "hidden md:block" },
  { left: "78%", delay: 1.2, dur: 9.5, cls: "" },
  { left: "92%", delay: 3.3, dur: 7.5, cls: "hidden md:block" },
];

const SPARKLES = [
  { top: "24%", left: "14%", size: 10, delay: 0.4 },
  { top: "18%", left: "82%", size: 14, delay: 1.6 },
  { top: "62%", left: "9%", size: 8, delay: 2.6 },
  { top: "70%", left: "88%", size: 11, delay: 0.9 },
  { top: "40%", left: "93%", size: 7, delay: 3.2 },
  { top: "34%", left: "5%", size: 12, delay: 2.1 },
];

const SWEEPS = [
  { d: "M-80 640 C 260 470, 560 780, 900 580 S 1320 360, 1540 470", width: 1.2, opacity: 0.7, delay: 0.6 },
  { d: "M-80 700 C 300 560, 620 820, 960 640 S 1340 440, 1540 540", width: 0.8, opacity: 0.45, delay: 0.9 },
  { d: "M-80 250 C 240 330, 520 140, 860 240 S 1300 380, 1540 260", width: 0.8, opacity: 0.35, delay: 1.2 },
];

function Sparkle({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={GOLD} aria-hidden="true">
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" />
    </svg>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[90vh] lg:min-h-screen w-full flex items-center justify-center overflow-hidden bg-base pt-24 pb-12">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover scale-[1.02]">
          <source src="/portrait-of-an-elegant-lady-SBV-311126267-HD.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-black/40"></div>
      </div>

      {/* Decorative animated lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Vertical hairlines with a travelling light */}
        {RAYS.map((r, i) => (
          <div key={i} className={`absolute top-0 h-full w-px bg-white/[0.07] overflow-hidden ${r.cls}`} style={{ left: r.left }}>
            <motion.div
                className="absolute left-0 w-px h-1/3 motion-reduce:hidden"
                style={{ background: `linear-gradient(to bottom, transparent, ${GOLD}, transparent)` }}
                initial={{ y: "-100%" }}
                animate={{ y: "300%" }}
                transition={{ duration: r.dur, delay: r.delay, repeat: Infinity, ease: "linear", repeatDelay: 1.5 }}
              />
          </div>
        ))}

        {/* Sweeping gold curves that draw in, then gently float */}
        <motion.svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
          animate={reduce ? undefined : { y: [0, -14, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <defs>
            <linearGradient id="hero-sweep" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor={GOLD} stopOpacity="0" />
              <stop offset="0.3" stopColor={GOLD} />
              <stop offset="0.7" stopColor="#e8d9bd" />
              <stop offset="1" stopColor={GOLD} stopOpacity="0" />
            </linearGradient>
          </defs>
          {SWEEPS.map((s, i) => (
            <motion.path
              key={i}
              d={s.d}
              stroke="url(#hero-sweep)"
              strokeWidth={s.width}
              initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: s.opacity }}
              transition={{ duration: 2.8, delay: s.delay, ease: EASE }}
            />
          ))}
        </motion.svg>

        {/* Twinkling sparkles */}
        {SPARKLES.map((p, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ top: p.top, left: p.left }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={reduce ? { opacity: 0.6, scale: 1 } : { opacity: [0, 0.9, 0], scale: [0.4, 1, 0.4], rotate: [0, 90] }}
            transition={reduce ? { duration: 0 } : { duration: 3.6, delay: p.delay, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
          >
            <Sparkle size={p.size} />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 md:px-12 w-full mt-12 md:mt-20">
        <div className="max-w-5xl">
          {/* Eyebrow with lines growing out from the centre */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex items-center justify-center gap-4 md:gap-6 mb-8"
          >
            <motion.span
              className="h-px w-6 md:w-20 origin-right"
              style={{ background: `linear-gradient(to left, ${GOLD}, transparent)` }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
            />
            <span className="font-sans font-medium tracking-[0.25em] md:tracking-[0.4em] text-[10px] md:text-xs text-white/80 uppercase whitespace-nowrap">
              Welcome to The Salt Ranch
            </span>
            <motion.span
              className="h-px w-6 md:w-20 origin-left"
              style={{ background: `linear-gradient(to right, ${GOLD}, transparent)` }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
            />
          </motion.div>

          <h1 className="font-serif text-6xl md:text-8xl lg:text-[7.5rem] text-white mb-8 leading-[0.95] drop-shadow-2xl">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
            >
              Premier Med Spa
            </motion.span>
            <motion.span
              className="relative inline-block italic font-light text-[#b09977] pb-4"
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.4, delay: 0.45, ease: EASE }}
            >
              in Mont Belvieu, TX
              {/* Hand-drawn flourish underline */}
              <svg
                className="absolute left-0 -bottom-1 w-full h-5 md:h-7"
                viewBox="0 0 400 24"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M6 16 C 90 4, 190 6, 270 12 S 370 18, 394 8"
                  stroke={GOLD}
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: reduce ? 1 : 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.6, delay: 1.3, ease: "easeInOut" }}
                />
                <motion.path
                  d="M60 21 C 150 14, 250 15, 340 19"
                  stroke={GOLD}
                  strokeOpacity="0.5"
                  strokeWidth="1"
                  strokeLinecap="round"
                  initial={{ pathLength: reduce ? 1 : 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.4, delay: 1.7, ease: "easeInOut" }}
                />
              </svg>
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.7, ease: EASE }}
          >
            <p className="text-white/80 text-lg md:text-xl font-light leading-relaxed mb-12 mx-auto max-w-2xl drop-shadow-md">
              Experience elevated aesthetics, advanced precision skincare, and absolute luxury at the ultimate anti-aging destination by Shelbi Aesthetics.
            </p>

            <Link to="/monthly-promotions" className="inline-flex items-center gap-3 mb-10 border border-[#b09977]/70 bg-black/20 backdrop-blur-sm text-white/90 font-sans text-[10px] md:text-[11px] tracking-[0.2em] uppercase px-6 py-3 rounded-full hover:bg-[#b09977] hover:text-white transition-all duration-500">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b09977] animate-pulse" />
              December Specials &mdash; Shelbi Glow Experience $399
              <ArrowRight className="w-3 h-3" />
            </Link>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/services" className="bg-transparent border border-white/40 text-white font-sans font-semibold tracking-[0.2em] text-[11px] uppercase px-12 py-5 hover:bg-white hover:text-primary transition-all duration-500 backdrop-blur-sm flex items-center justify-center gap-3">
                Explore Procedures <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a href="https://shelbiaesthetics.myaestheticrecord.com/online-booking" target="_blank" rel="noopener noreferrer" className="bg-[#b09977] border border-[#b09977] text-white font-sans font-semibold tracking-[0.2em] text-[11px] uppercase px-12 py-5 hover:bg-transparent hover:text-white transition-all duration-500 flex justify-center items-center">
                Book Consultation
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
