import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const servicesList = [
  { 
    name: "Neurotoxins", 
    slug: "injectables",
    description: "Botox, Dysport, and modern formulations for natural contouring.",
    image: "https://www.symmetrydentist.com/wp-content/uploads/2025/04/thinking-about-botox-important-fact-to-consider-first.jpg",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/5] lg:aspect-auto"
  },
  { 
    name: "Dermal Fillers", 
    slug: "dermal-fillers",
    description: "Volume restoration, lip enhancement, and facial balancing.",
    image: "https://markmedicalcare.com/wp-content/uploads/2023/05/cosmetic-fillers.jpeg",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/5] lg:aspect-auto"
  },
  { 
    name: "Skin Rejuvenation", 
    slug: "skin-rejuvenation",
    description: "Deep hydration, microneedling, and collagen.",
    image: "https://delrayplasticsurgery.com/wp-content/uploads/2023/04/AdobeStock_235442087-scaled.jpeg",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/5] lg:aspect-auto"
  },
  { 
    name: "Advanced Lasers", 
    slug: "advanced-lasers",
    description: "Clinical resurfacing and precise pigmentation correction.",
    image: "https://dermsurgery.net/wp-content/uploads/2024/09/Untitled-design-2024-09-12T105216.382.png",
    colSpan: "lg:col-span-2",
    aspect: "aspect-[16/9] lg:aspect-auto"
  },
  { 
    name: "Vaginal Rejuvenation", 
    slug: "vaginal-rejuvenation",
    description: "Restoring confidence and comprehensive comfort.",
    image: "https://www.uhhospitals.org/-/media/images/blog/2018/08/tests-every-woman-should-have.jpg",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/5] lg:aspect-auto"
  },
  { 
    name: "Facials & Peels", 
    slug: "facials-peels",
    description: "Bespoke clinical treatments for your unique profile.",
    image: "https://florida-academy.edu/wp-content/uploads/2021/08/types-of-facial-florida-academy-1500x1000.jpg",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/5] lg:aspect-auto"
  },
  { 
    name: "Wellness Services", 
    slug: "wellness",
    description: "Holistic approaches including IV therapy and vitamin injections.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/5] lg:aspect-auto"
  },
  { 
    name: "Exosome Hair Injection", 
    slug: "exosome-hair-injection",
    description: "Experience the future of hair restoration.",
    image: "https://bionixclinic.com/wp-content/uploads/2024/08/exosome-therapy-hair-loss-dubai-1.png",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/5] lg:aspect-auto"
  },
  { 
    name: "PRP Therapy", 
    slug: "prp",
    description: "Harness the power of your body's own growth factors.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTesXFDTCXb6W9gZkmcN7eFVBXeagON4YC4Mg&s",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/5] lg:aspect-auto"
  },
];

export function Services() {
  return (
    <section id="services" className="bg-[#f8f7f5] py-32 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-sans font-semibold tracking-[0.2em] text-[10px] md:text-xs text-[#b09977] uppercase mb-4 inline-block"
            >
              Comprehensive Care
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-5xl md:text-6xl text-primary leading-tight"
            >
              Procedures & <br className="hidden md:block"/><span className="italic text-[#b09977]">Treatments</span>
            </motion.h2>
          </div>
          <Link to="/services/injectables" className="inline-flex items-center gap-3 text-primary font-semibold hover:text-[#b09977] transition-all text-xs uppercase tracking-widest group border-b border-primary/30 pb-1 w-fit">
            View All Treatments <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:auto-rows-[450px]">
          {servicesList.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: (index % 3) * 0.1 }}
              className={`group relative overflow-hidden bg-base shadow-sm hover:shadow-xl transition-all duration-700 ${service.colSpan} ${service.aspect}`}
            >
              <img loading="lazy" decoding="async" 
                src={service.image} 
                alt={service.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
              
              <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end">
                <h3 className="font-serif text-3xl md:text-4xl text-white mb-2 transform transition-transform duration-500 group-hover:-translate-y-2">
                  {service.name}
                </h3>
                <p className="text-white/90 font-light text-[15px] max-w-sm mb-6 transform opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 hidden md:block">
                  {service.description}
                </p>
                <Link 
                  to={`/services/${service.slug}`} 
                  className="bg-white/10 backdrop-blur-md text-white border border-white/30 uppercase tracking-[0.2em] text-[10px] font-semibold px-8 py-4 hover:bg-white hover:text-primary transition-all duration-500 w-fit transform opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0"
                >
                  Explore Procedure
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
