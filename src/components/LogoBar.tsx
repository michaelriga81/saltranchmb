export function LogoBar() {
  const logos = [
    { src: "https://www.idealdermatology.com/wp-content/uploads/2023/03/botox-logo.png", alt: "Botox" },
    { src: "https://www.amdplasticsurgery.com/wp-content/uploads/2025/08/Dysport_wrinkle_blocker-1.png", alt: "Dysport" },
    { src: "https://ylift.com/wp-content/uploads/2023/04/jeuveau-pink-logo.png", alt: "Jeuveau" },
    { src: "https://www.evexias.com/wp-content/uploads/2025/08/ehs_logo_white.svg", alt: "Evexias", className: "brightness-0" }, // Forcing white logo to dark via brightness
    { src: "https://sciton.com/em/common-assets/sciton-logo-color.png", alt: "Sciton", className: "brightness-0" } // Ensuring color logos match the clinical elegant theme
  ];

  return (
    <section className="w-full bg-primary/5 py-16 px-6 border-y border-primary/10">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-primary/70 mb-10 font-medium">
          Trusted Partners & Premier Products
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 hover:opacity-100 transition-opacity duration-700">
          {logos.map((logo, index) => (
            <img loading="lazy" decoding="async" 
              key={index}
              src={logo.src} 
              alt={logo.alt}
              className={`h-6 md:h-8 lg:h-10 w-auto object-contain mix-blend-multiply opacity-80 grayscale hover:grayscale-0 transition-all duration-500 ${logo.className || ''}`}
              referrerPolicy="no-referrer"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
