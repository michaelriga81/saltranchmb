import { motion } from "motion/react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";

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
            <form action="https://formsubmit.co/shelbi@shelbiaestheticswellness.com" method="POST" className="space-y-6">
              <input type="hidden" name="_subject" value="New Contact Form Submission - The Salt Ranch" />
              <input type="hidden" name="_template" value="table" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-2">First Name</label>
                  <input type="text" id="firstName" name="First Name" className="w-full border-b border-primary/20 bg-transparent py-3 px-0 focus:outline-none focus:border-primary transition-colors text-ink placeholder:text-ink/30" placeholder="Jane" required />
                </div>
                <div>
                  <label htmlFor="lastName" className="block font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-2">Last Name</label>
                  <input type="text" id="lastName" name="Last Name" className="w-full border-b border-primary/20 bg-transparent py-3 px-0 focus:outline-none focus:border-primary transition-colors text-ink placeholder:text-ink/30" placeholder="Doe" required />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-2">Email Address</label>
                <input type="email" id="email" name="Email" className="w-full border-b border-primary/20 bg-transparent py-3 px-0 focus:outline-none focus:border-primary transition-colors text-ink placeholder:text-ink/30" placeholder="jane.doe@example.com" required />
              </div>

              <div>
                <label htmlFor="phone" className="block font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-2">Phone Number</label>
                <input type="tel" id="phone" name="Phone" className="w-full border-b border-primary/20 bg-transparent py-3 px-0 focus:outline-none focus:border-primary transition-colors text-ink placeholder:text-ink/30" placeholder="(555) 123-4567" required />
              </div>

              <div>
                <label htmlFor="message" className="block font-sans text-[11px] tracking-widest uppercase text-primary/70 mb-2">Message</label>
                <textarea id="message" name="Message" rows={4} className="w-full border-b border-primary/20 bg-transparent py-3 px-0 focus:outline-none focus:border-primary transition-colors text-ink placeholder:text-ink/30 resize-none" placeholder="Tell us how we can help..." required></textarea>
              </div>

              {/* SMS consent for A2P 10DLC: both optional and unchecked by default. Keep this wording exactly. */}
              <fieldset className="space-y-4 pt-2">
                <legend className="sr-only">Text message preferences (optional)</legend>
                <label htmlFor="smsTransactional" className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" id="smsTransactional" name="SMS Transactional Opt-In" value="Yes" className="mt-1 h-4 w-4 shrink-0 accent-primary" />
                  <span className="text-[13px] leading-relaxed text-ink/75 font-light">
                    <span className="font-medium text-ink">Transactional Messages Opt-In:</span> By checking this box, I consent to receive transactional messages related to my account, orders, or services I have requested. These messages may include appointment reminders, order confirmations, and account notifications. Message frequency may vary. Message &amp; data rates may apply. Reply HELP for help or STOP to opt out.
                  </span>
                </label>
                <label htmlFor="smsMarketing" className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" id="smsMarketing" name="SMS Marketing Opt-In" value="Yes" className="mt-1 h-4 w-4 shrink-0 accent-primary" />
                  <span className="text-[13px] leading-relaxed text-ink/75 font-light">
                    <span className="font-medium text-ink">Marketing Messages Opt-In:</span> By checking this box, I consent to receive marketing and promotional messages, including special offers, discounts, and product updates. Message frequency may vary. Message &amp; data rates may apply. Reply HELP for help or STOP to opt out.
                  </span>
                </label>
                <p className="text-[12px] text-ink/60 font-light">
                  See our{" "}
                  <Link to="/terms-of-service#mobile-terms" className="underline underline-offset-2 hover:text-primary">Mobile Terms of Service</Link>
                  {" "}and{" "}
                  <Link to="/privacy-policy" className="underline underline-offset-2 hover:text-primary">Privacy Policy</Link>.
                </p>
              </fieldset>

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
