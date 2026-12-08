import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const teamMembers = [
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

export function PracticePage() {
  return (
    <div className="w-full bg-[#f8f7f5] pb-0">
      {/* 1. Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat bg-fixed object-cover"
          style={{ backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/67141a9fdec1dd7fbddf6468/b7084780-69a4-4c48-9a6a-409d30ed8b06/Screen+Shot+2024-10-19+at+4.38.43+PM.png')` }}
        />
        
        {/* Elegant moody gradient overlay */}
        <div className="absolute inset-0 bg-primary/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1e1d]/90 via-[#1a1e1d]/40 to-transparent"></div>
        
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center flex flex-col items-center pt-20">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="font-sans text-[11px] md:text-xs tracking-[0.4em] text-white/80 font-medium uppercase mb-6 block"
          >
            Welcome to The Salt Ranch
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-7xl lg:text-7xl leading-[1.1] text-white mb-8 drop-shadow-2xl"
          >
            The Practice
          </motion.h1>
        </div>
      </section>

      {/* 2. Philosophy Section */}
      <section className="py-24 md:py-32 px-6 lg:px-12 max-w-4xl mx-auto text-center border-b border-primary/10">
        <h2 className="font-serif text-3xl md:text-5xl text-primary mb-8 leading-tight">
          Where regenerative science meets <br/>
          <span className="italic text-[#b09977]">artistic intuition.</span>
        </h2>
        <div className="w-16 h-px bg-[#b09977]/50 mx-auto mb-8"></div>
        <p className="text-ink/80 text-lg md:text-xl font-light leading-relaxed mb-8">
          The Salt Ranch by Shelbi Aesthetics is a sanctuary dedicated to holistic facial balancing, cellular wellness, and elevated natural confidence. We believe that true luxury lies in expert subtlety. Our practitioners leverage decades of medical expertise and the most advanced regenerative technologies in the world to curate a beautifully refined version of you.
        </p>
      </section>

      {/* 3. Team Roster Grid */}
      <section className="py-24 md:py-32 px-6 lg:px-12 bg-[#E5E3DC]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <span className="font-sans font-semibold tracking-[0.2em] text-[10px] md:text-xs text-[#b09977] uppercase mb-4 inline-block">
                Our Experts
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-primary leading-tight">
                Meet the <span className="italic text-[#b09977]">Team</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
            {teamMembers.map((member, idx) => (
              <motion.div 
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="group flex flex-col"
              >
                <div className="w-full aspect-[3/4] overflow-hidden mb-8 relative">
                  <img loading="lazy" decoding="async" 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  {/* Elegant decorative frame overlay */}
                  <div className="absolute inset-0 border border-white/20 mix-blend-overlay pointer-events-none transition-all duration-500 group-hover:border-white/50 m-4"></div>
                </div>
                
                <h3 className="font-serif text-3xl text-primary mb-2 flex items-center gap-2">
                  {member.name}
                  {member.credentials && <span className="font-sans text-xs tracking-widest text-[#b09977] uppercase font-semibold">{member.credentials}</span>}
                </h3>
                <h4 className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#b09977] font-semibold mb-6">
                  {member.role}
                </h4>
                <div className="w-12 h-px bg-primary/20 mb-6"></div>
                <p className="text-ink/80 font-light leading-relaxed text-[15px] whitespace-pre-wrap">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
