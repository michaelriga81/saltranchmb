import { motion } from "motion/react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer id="contact" className="bg-primary text-white pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8 border-b border-white/20 pb-16">
        
        <div className="flex flex-col gap-6 md:col-span-2 pr-0 md:pr-12">
          <h2 className="font-serif text-4xl tracking-wide">
            The Salt Ranch
          </h2>
          <p className="text-[10px] tracking-[0.2em] uppercase text-base font-medium -mt-4">By Shelbi Aesthetics</p>
          <p className="text-white/80 text-[15px] font-light leading-relaxed mt-2 max-w-sm">
            Elevating the standard of minimally invasive facial and body rejuvenation, right here in Baytown, TX.
          </p>

          <div className="mt-4">
            <h4 className="uppercase font-sans tracking-[0.15em] text-[11px] font-semibold text-base mb-2">Hours</h4>
            <div className="text-white/80 font-light text-sm space-y-1">
              <p className="flex justify-between max-w-[280px]"><span>Sunday — Monday</span> <span>Closed</span></p>
              <p className="flex justify-between max-w-[280px]"><span>Tuesday — Friday</span> <span>9am — 4:30pm</span></p>
              <p className="flex justify-between max-w-[280px]"><span>Saturday</span> <span>9am — 12pm</span></p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 text-sm">
          <h4 className="uppercase font-sans tracking-[0.15em] text-[11px] font-semibold text-base mb-2">Patient Links</h4>
          <a href="https://shelbiaesthetics.myaestheticrecord.com/online-booking" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors font-light">Schedule Consultation</a>
          <Link to="/monthly-promotions" className="text-white/80 hover:text-white transition-colors font-light">December Specials</Link>
          <Link to="/membership" className="text-white/80 hover:text-white transition-colors font-light">Memberships</Link>
          <Link to="/gallery" className="text-white/80 hover:text-white transition-colors font-light">Before & After Gallery</Link>
          <Link to="/faq" className="text-white/80 hover:text-white transition-colors font-light">FAQ</Link>
          <Link to="/shop/gift-cards" className="text-white/80 hover:text-white transition-colors font-light">Gift Cards</Link>
          <a href="/" className="text-white/80 hover:text-white transition-colors font-light">Patient Portal</a>
          <a href="/" className="text-white/80 hover:text-white transition-colors font-light">Careers</a>
        </div>

        <div className="flex flex-col gap-5 text-sm">
          <h4 className="uppercase font-sans tracking-[0.15em] text-[11px] font-semibold text-base mb-2">Contact Us</h4>
          <p className="text-white/80 font-light leading-relaxed">
            4319 North Farm to Market 565 Road A<br/>
            Baytown, TX 77523
          </p>
          <p className="text-white/80 font-light mt-1">
            <a href="mailto:info@shelbiaestheticswellness.com" className="hover:text-white transition-colors block mb-1">info@shelbiaestheticswellness.com</a>
            <a href="tel:+12817573250" className="hover:text-white transition-colors">(281) 757-3250</a>
          </p>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-8 flex flex-col items-center justify-between gap-6 text-xs text-white/50 font-light lg:flex-row">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-1">
          <p>&copy; {new Date().getFullYear()} The Salt Ranch by Shelbi Aesthetics. All rights reserved.</p>
          <p className="text-[11px] text-white/40 mt-1 mb-2">All sales are final. No refunds at all.</p>
          <p>
            Developed by <a href="https://bluewolfagency.co" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline decoration-white/30 underline-offset-2">BlueWolf Marketing Agency</a>
          </p>
        </div>
        <div className="flex gap-6">
          <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          <a href="/" className="hover:text-white transition-colors">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}
