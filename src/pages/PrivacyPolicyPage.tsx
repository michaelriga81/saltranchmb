import { motion } from "motion/react";

export function PrivacyPolicyPage() {
  return (
    <main className="w-full bg-white pt-40 pb-24 px-6 md:px-12 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-ink font-light leading-relaxed"
        >
          <h1 className="font-serif text-4xl md:text-5xl text-primary mb-4">Privacy Policy</h1>
          <p className="text-xs font-sans tracking-[0.2em] uppercase text-primary/60 mb-12">Last updated: 12/10/2026</p>
          
          <div className="space-y-10">
            <section>
              <h2 className="font-serif text-2xl text-primary mb-4">1. Introduction</h2>
              <p>Welcome to Shelbi Aesthetics. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary mb-4">2. Data We Collect</h2>
              <p className="mb-4">We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
                <li><strong>Contact Data</strong> includes billing address, delivery address, email address and telephone numbers.</li>
                <li><strong>Health Data</strong> includes medical history and information relevant to the aesthetic treatments you receive.</li>
                <li><strong>Technical Data</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary mb-4">3. How We Use Your Data</h2>
              <p className="mb-4">We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Where we need to perform the contract we are about to enter into or have entered into with you (e.g., providing treatments).</li>
                <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                <li>Where we need to comply with a legal obligation.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary mb-4">4. Data Security</h2>
              <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary mb-4">5. Text Messaging (SMS)</h2>
              <p className="mb-4">If you opt in to text messages, we use your mobile number only to send the messages you agreed to receive, such as appointment reminders, account notifications and, if you chose them, special offers. You can reply STOP at any time to opt out or HELP for help. Message and data rates may apply.</p>
              <p>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-primary mb-4">6. Contact Us</h2>
              <p className="mb-2">If you have any questions about this privacy policy or our privacy practices, please contact us at:</p>
              <p><strong>Email:</strong> <a href="mailto:Shelbi@ShelbiAestheticsWellness.com" className="text-primary hover:text-[#b09977] transition-colors">Shelbi@ShelbiAestheticsWellness.com</a><br/>
              <strong>Phone:</strong> <a href="tel:+12817573250" className="text-primary hover:text-[#b09977] transition-colors">(281) 757-3250</a></p>
            </section>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
