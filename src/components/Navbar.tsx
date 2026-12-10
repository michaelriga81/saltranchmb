import { motion, AnimatePresence } from "motion/react";
import { Menu, MapPin, Phone, ChevronDown, X } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileProceduresOpen, setIsMobileProceduresOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== "/") {
      e.preventDefault();
      navigate(`/${hash}`);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      <div className="bg-primary text-white py-2 px-6 md:px-12 flex justify-between items-center text-[10px] md:text-[11px] tracking-widest uppercase font-sans font-medium">
        <div className="flex items-center gap-6 hidden md:flex text-white/80">
          <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer"><MapPin className="w-3 h-3" /> Mont Belvieu, TX</span>
          <a href="tel:+12817573250" className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer"><Phone className="w-3 h-3" /> (281) 757-3250</a>
        </div>
        <Link to="/monthly-promotions" className="flex-1 md:flex-none text-center md:text-right text-base text-[10px] hover:text-white transition-colors">
          <span className="text-[#d8c4a3]">December Specials</span> &middot; Shelbi Glow Experience $399 &middot; Laser Specials + Free ExoBlanc
        </Link>
      </div>
      
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex items-center justify-between px-6 py-4 md:px-12 bg-white/95 backdrop-blur-md border-b border-primary/10 shadow-sm"
      >
        <Link to="/" className="flex flex-col items-start leading-none pointer-events-auto">
          <span className="font-serif text-2xl md:text-3xl tracking-widest uppercase text-primary">The Salt Ranch</span>
          <span className="text-[9px] tracking-[0.2em] uppercase text-primary/80 mt-1">By Shelbi Aesthetics</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-8 text-[11px] tracking-[0.15em] uppercase text-primary font-medium font-sans">
          <div className="group relative">
            <Link to="/practice" className="flex items-center gap-1 hover:text-ink transition-colors py-4 cursor-pointer">
              The Practice <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
            </Link>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-64 bg-white rounded-2xl shadow-xl shadow-primary/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-3 z-50 border border-primary/5 overflow-hidden">
              <Link to="/practice" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">About Us</Link>
              <Link to="/gallery" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Before & After Gallery</Link>
              <Link to="/membership" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Memberships</Link>
              <Link to="/faq" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">FAQ</Link>
            </div>
          </div>
          
          <div className="group relative">
            <Link to="/services" className="flex items-center gap-1 hover:text-ink transition-colors py-4 cursor-pointer">
              Procedures <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
            </Link>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-64 bg-white rounded-2xl shadow-xl shadow-primary/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-3 z-50 border border-primary/5 overflow-hidden">
              <Link to="/services/injectables" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Neurotoxins</Link>
              <Link to="/services/dermal-fillers" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Dermal Fillers</Link>
              <Link to="/services/skin-rejuvenation" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Skin Rejuvenation</Link>
              <Link to="/services/advanced-lasers" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Advanced Lasers</Link>
              <Link to="/services/vaginal-rejuvenation" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Vaginal Rejuvenation</Link>
              <Link to="/services/facials-peels" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Facials & Peels</Link>
              <Link to="/services/wellness" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Wellness</Link>
              <Link to="/services/exosome-hair-injection" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Exosome Hair Injection</Link>
              <Link to="/services/prp" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">PRP Therapy</Link>
            </div>
          </div>

          <Link to="/monthly-promotions" className="relative hover:text-ink transition-colors">
            Specials
            <span className="absolute -top-2.5 -right-5 bg-[#b09977] text-white text-[7px] tracking-[0.15em] px-1.5 py-0.5 rounded-full">DEC</span>
          </Link>

          <div className="group relative">
            <span className="flex items-center gap-1 hover:text-ink transition-colors py-4 cursor-pointer">
              Shop <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
            </span>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-64 bg-white rounded-2xl shadow-xl shadow-primary/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-3 z-50 border border-primary/5 overflow-hidden">
              <Link to="/shop/gift-cards" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Gift Cards</Link>
              <a href="https://aurowellness.com/?sca_ref=10666843.FlXxEQ91nF" target="_blank" rel="noopener noreferrer" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Auro Wellness</a>
              <a href="https://zoskinhealth.com/?practice-ref=75051&practice-name=Shelbi+Aesthetics+and+Wellness" target="_blank" rel="noopener noreferrer" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">ZO Skin Health</a>
              <a href="https://www.ourself.com/?provider_acc_id=30199" target="_blank" rel="noopener noreferrer" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Ourself</a>
              <a href="https://www.colorescience.com/collections/retailer-landing-page?designate-location=25086" target="_blank" rel="noopener noreferrer" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">Colorescience</a>
              <a href="https://hydropeptide.com/?rfsn=8908020.3b1aea" target="_blank" rel="noopener noreferrer" className="px-6 py-3 hover:bg-base text-[10px] font-sans uppercase tracking-[0.15em] text-primary hover:text-ink transition-colors">HydroPeptide</a>
            </div>
          </div>
          <Link to="/contact" className="hover:text-ink transition-colors">Contact</Link>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://shelbiaesthetics.myaestheticrecord.com/online-booking" target="_blank" rel="noopener noreferrer" className="hidden md:block bg-primary text-white font-sans text-[10px] font-semibold tracking-widest uppercase px-8 py-3.5 rounded-none hover:bg-ink transition-all duration-300">
            Book Online
          </a>
          <button onClick={toggleMobileMenu} className="lg:hidden p-2 text-primary">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed top-[73px] left-0 right-0 bg-white border-t border-primary/10 overflow-y-auto pb-32 shadow-xl z-40"
          >
            <div className="flex flex-col p-6 space-y-6 font-sans text-sm tracking-[0.15em] uppercase text-primary font-medium">
              <div className="flex flex-col space-y-4 pb-4 border-b border-primary/10">
                <Link to="/practice" onClick={() => setIsMobileMenuOpen(false)} className="text-xl tracking-widest hover:text-ink transition-colors text-left">
                  The Practice
                </Link>
                <div className="flex flex-col pl-4 space-y-4 border-l-2 border-primary/10">
                  <Link to="/practice" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">About Us</Link>
                  <Link to="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Before & After Gallery</Link>
                  <Link to="/membership" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Memberships</Link>
                  <Link to="/faq" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">FAQ</Link>
                </div>
              </div>
              
              <div className="flex flex-col space-y-4 pb-4 border-b border-primary/10">
                <Link 
                  to="/services" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-xl tracking-widest hover:text-ink transition-colors text-left"
                >
                  Procedures
                </Link>
                
                <div className="flex flex-col pl-4 space-y-4 border-l-2 border-primary/10">
                  <Link to="/services/injectables" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Neurotoxins</Link>
                  <Link to="/services/dermal-fillers" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Dermal Fillers</Link>
                  <Link to="/services/skin-rejuvenation" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Skin Rejuvenation</Link>
                  <Link to="/services/advanced-lasers" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Advanced Lasers</Link>
                  <Link to="/services/vaginal-rejuvenation" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Vaginal Rejuvenation</Link>
                  <Link to="/services/facials-peels" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Facials & Peels</Link>
                  <Link to="/services/wellness" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Wellness</Link>
                  <Link to="/services/exosome-hair-injection" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Exosome Hair</Link>
                  <Link to="/services/prp" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">PRP Therapy</Link>
                </div>
              </div>

              <Link to="/monthly-promotions" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-ink transition-colors pb-4 border-b border-primary/10 text-xl tracking-widest flex items-center gap-3">
                December Specials <span className="bg-[#b09977] text-white text-[9px] tracking-[0.15em] px-2 py-0.5 rounded-full">NEW</span>
              </Link>

              <div className="flex flex-col space-y-4 pb-4 border-b border-primary/10">
                <span className="flex items-center gap-2 text-xl tracking-widest hover:text-ink transition-colors text-left">
                  Shop
                </span>
                
                <div className="flex flex-col pl-4 space-y-4 border-l-2 border-primary/10">
                  <Link to="/shop/gift-cards" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Gift Cards</Link>
                  <a href="https://aurowellness.com/?sca_ref=10666843.FlXxEQ91nF" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Auro Wellness</a>
                  <a href="https://zoskinhealth.com/?practice-ref=75051&practice-name=Shelbi+Aesthetics+and+Wellness" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">ZO Skin Health</a>
                  <a href="https://www.ourself.com/?provider_acc_id=30199" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Ourself</a>
                  <a href="https://www.colorescience.com/collections/retailer-landing-page?designate-location=25086" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">Colorescience</a>
                  <a href="https://hydropeptide.com/?rfsn=8908020.3b1aea" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="text-[12px] hover:text-ink transition-colors">HydroPeptide</a>
                </div>
              </div>

              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-ink transition-colors pb-4 border-b border-primary/10 text-xl tracking-widest">
                Contact
              </Link>

              <div className="pt-4 mt-8 flex flex-col gap-6 w-full">
                <a href="https://shelbiaesthetics.myaestheticrecord.com/online-booking" target="_blank" rel="noopener noreferrer" className="bg-primary text-white text-center font-sans text-xs font-semibold tracking-widest uppercase px-8 py-5 hover:bg-ink transition-all w-full">
                  Book Consultation
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
