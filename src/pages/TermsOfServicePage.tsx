import { motion } from "motion/react";
import { Link } from "react-router-dom";

export function TermsOfServicePage() {
  return (
    <main className="w-full bg-white pt-40 pb-24 px-6 md:px-12 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-ink font-light leading-relaxed"
        >
          <h1 className="font-serif text-4xl md:text-5xl text-primary mb-4">Terms of Service</h1>
          <p className="text-xs font-sans tracking-[0.2em] uppercase text-primary/60 mb-12">Last updated: 12/10/2026</p>
          
          <div className="space-y-10">
            <section>
              <h2 className="font-serif text-2xl text-primary mb-4">1. Agreement to Terms</h2>
              <p>By accessing or using our website and services, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you may not access the service.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary mb-4">2. Medical Disclaimer</h2>
              <p>The content on this website is provided for informational purposes only and is not intended as medical advice, nor is it a substitute for professional medical expertise or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition or treatment.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary mb-4">3. Appointments and Cancellations</h2>
              <p>We require a minimum of 24 hours notice for cancellation or rescheduling of appointments. Failure to provide sufficient notice may result in a cancellation fee. We reserve the right to refuse service to anyone for any reason at any time.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary mb-4">4. Payment and Pricing</h2>
              <p>All prices are subject to change without notice. Payment is due at the time of service unless other arrangements have been made in advance. We accept major credit cards and cash. We do not accept HSA/FSA cards.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary mb-4">5. Intellectual Property</h2>
              <p>The Service and its original content, features, and functionality are and will remain the exclusive property of Shelbi Aesthetics and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries.</p>
            </section>

            <section>
              <h2 id="mobile-terms" className="scroll-mt-40 font-serif text-2xl text-primary mb-4">6. Mobile Terms of Service</h2>
              <ol className="list-decimal pl-6 space-y-4">
                <li>Messages related to your account, orders, services, appointment reminders, marketing and promotional messages may be received. Frequency may vary.</li>
                <li>You can cancel the SMS service at any time by texting "STOP." After you send "STOP," we will confirm your unsubscribe via SMS. After this, you will no longer receive messages from us. If you would like to opt back in, you may sign up again as you did previously.</li>
                <li>If you are experiencing issues with the messaging program, reply with the keyword "HELP" for assistance, or contact us directly at <a href="mailto:Shelbi@ShelbiAestheticsWellness.com" className="text-primary underline underline-offset-2 hover:text-[#b09977] transition-colors">Shelbi@ShelbiAestheticsWellness.com</a> or <a href="tel:+12817573250" className="text-primary underline underline-offset-2 hover:text-[#b09977] transition-colors">(281) 757-3250</a>.</li>
                <li>Carriers are not liable for delayed or undelivered messages.</li>
                <li>Message and data rates may apply for any messages sent to you from us and from you to us. Message frequency may vary. For questions about your text or data plan, please contact your wireless provider.</li>
                <li>If you have questions regarding privacy, please review our Privacy Policy here: <Link to="/privacy-policy" className="text-primary underline underline-offset-2 hover:text-[#b09977] transition-colors">https://saltranchmb.com/privacy-policy</Link>.</li>
              </ol>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary mb-4">7. Contact Us</h2>
              <p className="mb-2">If you have any questions about these Terms, please contact us at:</p>
              <p><strong>Email:</strong> <a href="mailto:Shelbi@ShelbiAestheticsWellness.com" className="text-primary hover:text-[#b09977] transition-colors">Shelbi@ShelbiAestheticsWellness.com</a><br/>
              <strong>Phone:</strong> <a href="tel:+12817573250" className="text-primary hover:text-[#b09977] transition-colors">(281) 757-3250</a></p>
            </section>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
