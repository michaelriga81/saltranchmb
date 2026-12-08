import { motion } from "motion/react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export function ContactPage() {
  return (
    <main className="min-h-screen bg-base pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="font-sans tracking-[0.2em] text-[10px] md:text-[11px] uppercase font-semibold text-primary/60 mb-4">
            Get in Touch
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary mb-6">
            Contact Us
          </h1>
          <p className="text-ink/80 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            We are here to assist you on your journey to elevated wellness and 
            aesthetic confidence. Reach out to schedule a consultation or ask any questions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="bg-white p-8 md:p-12 shadow-sm"
          >
            <h2 className="font-serif text-2xl text-primary mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-2">First Name</label>
                  <input type="text" id="firstName" className="w-full border-b border-primary/20 bg-transparent py-3 px-0 focus:outline-none focus:border-primary transition-colors text-ink placeholder:text-ink/30" placeholder="Jane" required />
                </div>
                <div>
                  <label htmlFor="lastName" className="block font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-2">Last Name</label>
                  <input type="text" id="lastName" className="w-full border-b border-primary/20 bg-transparent py-3 px-0 focus:outline-none focus:border-primary transition-colors text-ink placeholder:text-ink/30" placeholder="Doe" required />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-2">Email Address</label>
                <input type="email" id="email" className="w-full border-b border-primary/20 bg-transparent py-3 px-0 focus:outline-none focus:border-primary transition-colors text-ink placeholder:text-ink/30" placeholder="jane.doe@example.com" required />
              </div>

              <div>
                <label htmlFor="phone" className="block font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-2">Phone Number</label>
                <input type="tel" id="phone" className="w-full border-b border-primary/20 bg-transparent py-3 px-0 focus:outline-none focus:border-primary transition-colors text-ink placeholder:text-ink/30" placeholder="(555) 123-4567" required />
              </div>

              <div>
                <label htmlFor="message" className="block font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-2">Message</label>
                <textarea id="message" rows={4} className="w-full border-b border-primary/20 bg-transparent py-3 px-0 focus:outline-none focus:border-primary transition-colors text-ink placeholder:text-ink/30 resize-none" placeholder="Tell us how we can help..." required></textarea>
              </div>

              <button type="submit" className="w-full bg-primary text-white font-sans text-[11px] tracking-widest uppercase py-4 hover:bg-ink transition-colors duration-300 mt-4">
                Submit Message
              </button>
            </form>
          </motion.div>

          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col space-y-12"
          >
            <div>
              <h2 className="font-serif text-3xl text-primary mb-8 tracking-tight">Visit The Salt Ranch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white shadow-sm flex-shrink-0 text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-1 font-semibold">Location</h3>
                    <p className="text-ink/80 leading-relaxed font-light">
                      803 Massey Tompkins Road<br />
                      Baytown, TX 77521
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white shadow-sm flex-shrink-0 text-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-1 font-semibold">Contact</h3>
                    <p className="text-ink/80 leading-relaxed font-light">
                      Phone: <a href="tel:+12817573250" className="hover:text-primary transition-colors">(281) 757-3250</a><br />
                      Emergency only: <a href="tel:+18323981362" className="hover:text-primary transition-colors">(832) 398-1362</a><br />
                      Fax: (281) 402-9211
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white shadow-sm flex-shrink-0 text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-1 font-semibold">Email</h3>
                    <p className="text-ink/80 leading-relaxed font-light">
                      <a href="mailto:Shelbi@ShelbiAestheticsWellness.com" className="hover:text-primary transition-colors">Shelbi@ShelbiAestheticsWellness.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white shadow-sm flex-shrink-0 text-primary">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-1 font-semibold">Hours</h3>
                    <div className="text-ink/80 leading-relaxed font-light grid grid-cols-2 gap-x-8">
                      <span>Sunday — Monday</span>
                      <span>Closed</span>
                      <span>Tuesday — Friday</span>
                      <span>9am — 4:30pm</span>
                      <span>Saturday</span>
                      <span>9am — 12pm</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder or Actual Map Image */}
            <div className="aspect-[16/9] w-full bg-white shadow-sm overflow-hidden relative group">
              {/* Optional: Add an actual Google Maps iframe or image here */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3463.1519782539655!2d-94.97858688489115!3d29.773229681981883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x863f5d5b7874ca95%3A0xe54d209192497eb3!2s803%20Massey%20Tompkins%20Rd%2C%20Baytown%2C%20TX%2077521!5e0!3m2!1sen!2sus!4v1715015525010!5m2!1sen!2sus" 
                className="absolute inset-0 w-full h-full border-0 filter grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500" 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
