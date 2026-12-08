import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type TeamMember = {
  name: string;
  role: string;
  credentials?: string;
  bio?: string;
  image: string;
};

const teamMembers: TeamMember[] = [
  {
    name: "Dr. Dean Nassar",
    role: "Medical Director",
    credentials: "MD",
    bio: "Dr. Dean Nassar serves as the Medical Director for Shelbi Aesthetics, providing expert clinical oversight and ensuring the highest standards of patient safety and care across all treatments.",
    image: "https://www.shelbiaestheticswellness.com/DeanNasser.png"
  },
  {
    name: "Shelbi Weatherly",
    role: "Founder & Lead Injector",
    credentials: "MSN, NP-C, FNP",
    bio: "I have been a nurse for over 27 years, and a trainer for Sciton lasers, TruBiologics, and Elastic Labs. I have been in the industry for 9 years now, and this is my passion.\n\nEducation and science are what drive the industry, and that is what I base my practice on. Regenerative medicine is the future, and that is how we treat people at Shelbi Aesthetics and Wellness.",
    image: "https://storage.googleapis.com/clients-ai-studio/Shelbi%20Aesthetics/304C2C4D-2078-4749-879A-EBA7D98530D3.PNG"
  },
  {
    name: "Kailey",
    role: "Aesthetic Nurse",
    credentials: "RN",
    bio: "Nurse since 2018 (fun fact Shelbi was my first nurse manager) have a wide range of experience including transplant, oncology, cardiology, etc. started working for shelbi in 2024.\n\nAttended extensive trainings on anatomy and injections and became certified with Sciton Lasers, Allergan, Merz, Evoulous, Galderma. I love helping people enhance their natural beauty and seeing people's reactions to their results is awesome.\n\nI'm a wife and a mother to two of the coolest twin boys. I love going to church, lasers, The Price is Right, and tennis.\n\nI offer Tuesday evening appointments to those who work Monday-Friday.",
    image: "https://storage.googleapis.com/clients-ai-studio/Shelbi%20Aesthetics/7FCD515B-FB53-4A72-B1E2-C8EA73DCAA01.PNG"
  },
  {
    name: "Jamie",
    role: "Aesthetic Nurse",
    credentials: "RN",
    bio: "Hi, I'm Jamie — ICU nurse, aesthetics injector, and firm believer in blending science with artistry.\n\nMy years in critical care built the foundation of my aesthetics brand: precision, great bedside manner, and trust. With the excellent education Shelbi provided I approach every treatment with the same caring I bring to the bedside, creating results that are refined, natural, and uniquely you.\n\nOutside of work, I'm grounded by my large family and entertained daily by our pets. I value balance, growth, and showing up fully — whether for my patients, my clients, or the people I love most.\n\nNursing is my foundation. Aesthetics is my artistry. Family is my why.",
    image: "https://storage.googleapis.com/clients-ai-studio/Shelbi%20Aesthetics/E7EE077F-A577-4C14-B32E-81BF37FDDA24.png"
  },
  {
    name: "Kristin",
    role: "Aesthetic Consultant",
    bio: "I'm a mental health counselor who transitioned over to Aesthetics by coercion from my big sister! I have a big personality and love being around people. I thrive on helping people find their worth; so bringing their inner beauty out for the world to see!",
    image: "https://storage.googleapis.com/clients-ai-studio/Shelbi%20Aesthetics/35D4C159-AEC8-4B3A-89B2-C632D40C1B24.png"
  },
  {
    name: "Jaci",
    role: "Front Desk Receptionist",
    bio: "My name is Jaci, and I am 24 years old. I currently work as a Front Desk Receptionist at Shelbi Aesthetics & Wellness, where I strive to bring positive energy and create a welcoming atmosphere for every client.\n\nAesthetics is truly my passion, and my ultimate goal is to become an injector. I am incredibly grateful for the opportunity to learn from Shelbi — she has taught me so much and continues to inspire me every day.\n\nIn my free time, I enjoy reading, watching movies, and going for runs. I genuinely love where I work and feel fortunate to be growing in an industry I'm so passionate about.",
    image: "https://storage.googleapis.com/clients-ai-studio/Shelbi%20Aesthetics/Jaci.png"
  }
];

export function Team() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth < 768 ? window.innerWidth * 0.85 : 380;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="w-full bg-[#f8f7f5] border-t border-primary/5">
      <div className="py-24 md:py-32 w-full max-w-7xl mx-auto px-6 md:px-12 overflow-hidden">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-16 relative gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-sans font-semibold tracking-[0.2em] text-[10px] md:text-xs text-[#b09977] uppercase mb-4"
            >
              The Artisans
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-6xl text-primary"
            >
              Meet Our <span className="italic text-[#b09977]">Experts</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-ink/90 mt-6 md:text-lg max-w-xl leading-relaxed"
            >
              Masterfully blending clinical precision with elevated artistry, our dedicated professionals guide your personalized rejuvenation journey.
            </motion.p>
          </div>
          
          <div className="flex gap-4 hidden sm:flex">
            <button 
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors group"
            >
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <button 
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors group"
            >
              <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        <div className="relative -mx-6 px-6 md:-mx-12 md:px-12 w-[calc(100%+3rem)] md:w-[calc(100%+6rem)]">
          <div 
            ref={scrollRef}
            className="flex items-start gap-6 md:gap-10 overflow-x-auto snap-x snap-mandatory pb-12 pt-4 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {teamMembers.map((member, i) => (
              <motion.div 
                key={i}
                onClick={() => setSelectedMember(member)}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "100px" }}
                transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="flex flex-col items-center text-center group cursor-pointer w-[280px] sm:w-[320px] md:w-[380px] shrink-0 snap-center"
              >
                <div className="w-full h-[370px] sm:h-[420px] md:h-[500px] p-2.5 rounded-t-[12rem] rounded-b-[4rem] border border-primary/10 group-hover:border-[#b09977]/40 transition-colors duration-700 mb-8 relative">
                  <div className="w-full h-full rounded-t-[11.5rem] rounded-b-[3.5rem] overflow-hidden relative bg-[#f4f3f0]">
                    <img loading="lazy" decoding="async" 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover opacity-85 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[1.5s] group-hover:scale-110 origin-center"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-[#495A58]/10 group-hover:bg-transparent transition-colors duration-700 z-10 pointer-events-none"></div>
                  </div>
                </div>
                
                <h3 className="font-serif text-2xl md:text-[28px] text-primary mb-2 group-hover:text-[#b09977] transition-colors duration-500">
                  {member.name}
                </h3>
                <p className="font-sans tracking-[0.2em] text-[10px] md:text-[11px] uppercase font-semibold text-primary/70 group-hover:text-primary transition-colors duration-500">
                  {member.role}
                </p>
                
                <div className="mt-4 h-8 flex flex-col items-center justify-start overflow-hidden">
                   <div className="w-[1px] h-0 bg-[#b09977]/60 group-hover:h-8 transition-all duration-700 ease-out"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar Drawer */}
      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMember(null)}
              className="absolute inset-0 bg-primary/40 backdrop-blur-sm cursor-pointer"
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedMember(null)}
                className="absolute top-6 right-6 z-10 bg-white/50 backdrop-blur p-2 rounded-full text-primary hover:bg-white transition-colors border border-primary/10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full aspect-[4/5] relative">
                <img loading="lazy" decoding="async" 
                  src={selectedMember.image} 
                  alt={selectedMember.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/20 to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 z-20 pb-6">
                  <h3 className="font-serif text-4xl text-white mb-2 leading-tight">
                    {selectedMember.name}
                  </h3>
                  {selectedMember.credentials && (
                    <p className="font-sans text-[10px] uppercase tracking-widest text-[#b09977] font-semibold">
                      {selectedMember.credentials}
                    </p>
                  )}
                </div>
              </div>

              <div className="p-8 md:p-10 pt-6 relative z-10 bg-white">
                <h4 className="font-sans text-[11px] uppercase tracking-[0.2em] text-primary/60 border-b border-primary/10 pb-4 mb-6">
                  {selectedMember.role}
                </h4>

                <div className="prose prose-sm prose-p:font-light prose-p:text-ink/80 prose-p:leading-relaxed">
                  {selectedMember.bio?.split('\n').map((paragraph, idx) => (
                    <p key={idx} className="mb-4">{paragraph}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
