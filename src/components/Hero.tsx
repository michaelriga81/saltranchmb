import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen w-full flex items-center justify-center overflow-hidden bg-base pt-24 pb-12">
      
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover scale-[1.02]"
        >
          <source src="/portrait-of-an-elegant-lady-SBV-311126267-HD.mp4" type="video/mp4" />
        </video>
        {/* Darkened overlay to ensure white text readability without the background box */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-black/40"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 md:px-12 w-full mt-12 md:mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl"
        >
          <span className="font-sans font-medium tracking-[0.4em] text-[10px] md:text-xs text-white/80 uppercase mb-8 block">
            Welcome to The Salt Ranch
          </span>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-[7.5rem] text-white mb-8 leading-[0.95] drop-shadow-2xl">
            Premier Med Spa <br className="hidden md:block" />
            <span className="italic font-light text-[#b09977]">in Mont Belvieu, TX</span>
          </h1>
          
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
    </section>
  );
}
