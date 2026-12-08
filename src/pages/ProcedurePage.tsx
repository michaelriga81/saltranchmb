import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ChevronDown, Check, ArrowRight, Play } from "lucide-react";
import { useState } from "react";

interface SubService {
  name: string;
  time: string;
  description: string;
}

interface ShowcaseCard {
  name: string;
  tagline: string;
  description: string;
  features: string[];
}

interface ShowcaseSection {
  title: string;
  subtitle: string;
  cards: ShowcaseCard[];
}

interface ComparisonTableRow {
  feature: string;
  values: string[];
}

interface ComparisonTable {
  title: string;
  subtitle: string;
  headers: string[];
  rows: ComparisonTableRow[];
}

interface FAQ {
  question: string;
  answer: string;
}

interface ProcedureData {
  name: string;
  tagline: string;
  description: string;
  image: string;
  heroVideo?: string;
  secondaryImage: string;
  tertiaryImage: string;
  overview: string;
  whyChooseUs: string;
  howItWorks: string;
  whatToExpect: string;
  benefits: string[];
  treatmentAreas: { name: string; description?: string }[];
  subServices?: SubService[];
  showcases?: ShowcaseSection;
  comparisonTable?: ComparisonTable;
  faqs: FAQ[];
  immersiveMedia?: { url: string; type: 'image' | 'video' };
}

export const proceduresData: Record<string, ProcedureData> = {
  "injectables": {
    name: "Injectables",
    tagline: "Neurotoxins & Fillers",
    description: "Neurotoxins & fillers for elegant, natural contouring.",
    image: "https://www.symmetrydentist.com/wp-content/uploads/2025/04/thinking-about-botox-important-fact-to-consider-first.jpg",
    secondaryImage: "https://www.westchestercosmeticdermatology.com//files/2024/11/woman-getting-cosmetic-botox-injection-in-forehead.jpg",
    tertiaryImage: "https://assets.clevelandclinic.org/transform/472ba8e9-a4be-4e4a-b659-460d87ee2639/recieve-Botox-Injection-1409471094-770x533-1_jpg",
    overview: "Our expertly administered injectables are designed to refresh and restore your natural beauty. Whether you are looking to smooth fine lines with neuromodulators (like Botox or Dysport) or build elegant contour with dermal fillers, our highly trained practitioners utilize advanced techniques to ensure seamless, undetectable results that enhance—not alter—your unique facial harmony.",
    whyChooseUs: "At The Salt Ranch by Shelbi Aesthetics, our founder brings over 27 years of nursing experience and serves as an industry trainer. We don’t just inject; we deeply understand anatomical science and regenerative medicine to offer you the safest, most precise, and naturally stunning outcomes.",
    howItWorks: "Injectables fall into two primary categories. Neuromodulators target the underlying muscle activity that causes expression lines. By temporarily blocking the nerve signals to specific facial muscles, the skin above is allowed to relax and smooth out. Dermal Fillers are gel-like substances (most commonly Hyaluronic Acid) placed beneath the skin to replace lost structural volume, enhance features like lips or cheekbones, and provide deep hydration.",
    whatToExpect: "Treatments are highly tolerated and typically take under 45 minutes. A topical numbing cream may be applied for maximum comfort. Results from dermal fillers are visible immediately, while neuromodulators typically take 3-7 days to naturally start taking effect, peaking around the two-week mark. Minimal downtime is required.",
    benefits: ["Smooths active fine lines and expression wrinkles", "Restores lost mid-face volume", "Enhances facial symmetry and lip hydration", "Virtually no downtime required"],
    treatmentAreas: [
      { name: "Forehead Lines" },
      { name: "Glabella (11 Lines)" },
      { name: "Crow's Feet" },
      { name: "Lip Enhancement" },
      { name: "Cheek & Mid-Face Contouring" },
      { name: "Jawline & Chin" },
      { name: "Masseters (Teeth Grinding)" }
    ],
    showcases: {
      title: "Our Neurotoxin Portfolio",
      subtitle: "Premium Formulas",
      cards: [
        {
          name: "Botox",
          tagline: "The Gold Standard",
          description: "Botox Cosmetic is the first and only FDA-approved treatment to temporarily make moderate to severe frown lines, crow's feet, and forehead lines look better in adults. It delivers predictable, subtle results, so you look like you, only with less noticeable facial lines.",
          features: ["FDA Approved", "Proven Safety Profile", "Predictable Results"]
        },
        {
          name: "Dysport",
          tagline: "Natural-Looking Motion",
          description: "Dysport is a prescription injection for temporary improvement in the look of moderate to severe frown lines between the eyebrows (glabellar lines). It's known for its slightly wider spread, making it excellent for larger areas like the forehead, offering natural-looking results.",
          features: ["Fast Onset", "Natural Look", "Great for Foreheads"]
        },
        {
          name: "Jeuveau",
          tagline: "Modern Tox",
          description: "Jeuveau (prabotulinumtoxinA-xvfs) is a modern prescription medicine that is injected into muscles and used in adults for a short period of time (temporary) to improve the look of moderate to severe frown lines between the eyebrows.",
          features: ["Modern Formula", "Precise", "#Newtox"]
        },
        {
          name: "Daxxify",
          tagline: "Long-Lasting Powered",
          description: "DAXXIFY is the only long-lasting frown line treatment. It is powered by a novel formula that stabilizes the active ingredient, resulting in a duration that can last up to twice as long as conventional neuromodulators.",
          features: ["Longest Lasting", "Vegan Formula"]
        }
      ]
    },
    comparisonTable: {
      title: "Compare Treatments",
      subtitle: "Find the right option for your aesthetic goals",
      headers: ["Botox", "Dysport", "Jeuveau", "Daxxify"],
      rows: [
        { feature: "Onset of Action", values: ["3-5 Days", "2-3 Days", "2-3 Days", "2-3 Days"] },
        { feature: "Typical Duration", values: ["3-4 Months", "3-4 Months", "3-4 Months", "6-9 Months"] },
        { feature: "Spread", values: ["Focused", "Wider Spread", "Focused", "Focused"] },
        { feature: "Primary Benefit", values: ["Proven Track Record", "Fast Acting & Natural", "Modern & Effective", "Long Lasting"] }
      ]
    },
    faqs: [
      { question: "How long do results last?", answer: "Neuromodulators typically last 3-4 months, while dermal fillers can last anywhere from 6 to 18 months depending on the type of filler used and the area treated." },
      { question: "Does getting injectables hurt?", answer: "Most patients report only mild discomfort. We use ultra-fine needles and offer topical medical-grade numbing cream prior to treatment to ensure your maximum comfort." },
      { question: "Will I look 'frozen' or 'overdone'?", answer: "No. Our philosophy is 'elegant, natural contouring'. We conservative approach to ensure you still have natural expression, just refreshed and rested." },
      { question: "What is the downtime?", answer: "Downtime is minimal. You can return to most normal activities immediately, though we advise avoiding strenuous exercise or lying down flat for 4 hours post-treatment." }
    ],
    immersiveMedia: { url: "/close-up-of-womans-face-woman-touching-her-skin-smiling-female-with-fresh-glowing-h-SBV-346811195-HD.mp4", type: "video" }
  },
  "dermal-fillers": {
    name: "Dermal Fillers",
    tagline: "Volumization & Contouring",
    description: "Tailored solutions for every aesthetic need.",
    image: "https://markmedicalcare.com/wp-content/uploads/2023/05/cosmetic-fillers.jpeg",
    secondaryImage: "https://estrogenica.com/wp-content/uploads/2024/11/Why-You-Should-Get-Cheek-Dermal-Fillers.png",
    tertiaryImage: "https://www.facesfirst.com/wp-content/uploads/2025/01/facial-rejuvenation-woman.jpg",
    overview: "Our highly tailored dermal filler treatments restore lost volume, enhance your natural bone structure, and balance your overall facial symmetry. Using modern, hyaluronic-acid based formulas, we provide subtle lifts and beautiful contouring to help you age gracefully.",
    whyChooseUs: "Because placement is everything. Our expert injectors prioritize anatomical safety over trendy techniques, meaning you'll look impeccably refreshed—never overfilled.",
    howItWorks: "Dermal fillers are strategically injected beneath the skin into specific fat pads or right above the bone. They act like a scaffold, pushing tissue upward, smoothing deep folds, and restoring hydration from the inside out.",
    whatToExpect: "Treatment takes anywhere from 30 to 60 minutes depending on the areas addressed. We prioritize your comfort with medical-grade numbing. Results are immediately visible, with full integration taking roughly two weeks. Temporary swelling or light bruising is completely normal.",
    benefits: ["Restores youthful plumpness to the mid-face", "Sharpens the jawline and chin profile", "Smooths out deep marionettes and smile lines", "Subtly plumps and deeply hydrates the lips"],
    treatmentAreas: [
      { name: "Cheeks", description: "Lift and contour the mid-face." },
      { name: "Lips", description: "Add volume and define shape." },
      { name: "Chin", description: "Project and balance the profile." },
      { name: "Jawline", description: "Define and sharpen the jawline." },
      { name: "Nasolabial Folds", description: "Soften smile lines." },
      { name: "Marionette Lines", description: "Lift the corners of the mouth." },
      { name: "Temples", description: "Restore volume to hollow temples." },
      { name: "Under Eyes", description: "Reduce the appearance of hollows." },
      { name: "Hands", description: "Rejuvenate aging hands." }
    ],
    showcases: {
      title: "Our Filler Treatments",
      subtitle: "Tailored solutions for every aesthetic need.",
      cards: [
        {
          name: "Cheek Filler",
          tagline: "Lift & Contour",
          description: "Restore lost volume and define your cheekbones. As we age, we lose bone density and fat pads in the mid-face. Cheek filler replenishes this volume, providing a subtle lift that rejuvenates the entire face.",
          features: ["Restores Volume", "Lifts Lower Face", "Defines Cheekbones"]
        },
        {
          name: "Lip Filler",
          tagline: "Plump & Define",
          description: "Enhance the shape, structure, and volume of your lips. Whether you want a subtle hydration boost or a more voluminous pout, our expert injectors tailor the treatment to your aesthetic goals.",
          features: ["Natural Looking", "Hydrating", "Customizable Volume"]
        },
        {
          name: "Facial Symmetry",
          tagline: "Balance & Harmony",
          description: "Correct asymmetries and balance facial features. Using strategic placement of dermal fillers, we can harmonize the chin, jawline, and other areas to create a more balanced and aesthetically pleasing profile.",
          features: ["Corrects Asymmetry", "Balances Profile", "Enhances Harmony"]
        },
        {
          name: "Dermal Filler",
          tagline: "Smooth & Restore",
          description: "A versatile solution for smoothing deep lines and folds, such as nasolabial folds and marionette lines. Dermal fillers restore a youthful smoothness to areas that have lost elasticity and volume.",
          features: ["Smooths Deep Lines", "Restores Youthfulness", "Versatile Treatment"]
        },
        {
          name: "SkinVive",
          tagline: "Hydrate & Glow",
          description: "The first and only FDA-approved hyaluronic acid (HA) microdroplet injectable in the US to improve skin smoothness of the cheeks. It increases hydration to provide a lasting glow for up to 6 months.",
          features: ["Microdroplet HA", "Increases Hydration", "Lasting Glow"]
        }
      ]
    },
    faqs: [
      { question: "How long do lip fillers last?", answer: "Depending on the product used and your individual metabolism, lip fillers generally last 6 to 12 months." },
      { question: "Will my face look puffy?", answer: "No. 'Pillow face' is the result of poor technique and overfilling. We take a conservative, balanced approach focusing on structural support rather than inflated volume." },
      { question: "Is the treatment reversible?", answer: "Yes, specifically for Hyaluronic Acid (HA) fillers. If needed, an enzyme called Hyaluronidase can completely dissolve the product." }
    ],
    immersiveMedia: { url: "/close-up-business-female-plump-smooth-lips-mouth-smiling-without-teeth-unrecognizab-SBV-353248351-HD.mp4", type: "video" }
  },
  "skin-rejuvenation": {
    name: "Skin Rejuvenation",
    tagline: "Microneedling & Hydration",
    description: "Deep hydration, microneedling, and collagen induction.",
    image: "https://delrayplasticsurgery.com/wp-content/uploads/2023/04/AdobeStock_235442087-scaled.jpeg",
    secondaryImage: "https://www.aboutfaceskin.com/wp-content/uploads/2019/09/Facial-and-Skin-Rejuvenation-1.jpg",
    tertiaryImage: "https://auraemd.com/wp-content/uploads/2023/12/Skin-Rejuvenation.jpeg",
    overview: "Transform the texture and tone of your skin through comprehensive, cellular-level rejuvenation therapies. Utilizing state-of-the-art microneedling, PRP/PRF therapies, and deeply hydrating treatments, we stimulate your body's own natural healing cascade to increase cellular turnover and restore a youthful, radiant, glass-like glow.",
    whyChooseUs: "We use the latest medical-grade devices and combine them with regenerative science, perfectly measuring the depth and frequency required for your specific skin type to maximize collagen production without unnecessary damage.",
    howItWorks: "Treatments like microneedling work by creating thousands of controlled micro-injuries in the epidermis. This triggers the skin's natural wound-healing process, prompting an immediate surge in collagen and elastin production. When paired with nourishing serums or your body's own platelet-rich plasma (PRP), these micro-channels allow for 100% absorption of vital nutrients straight to the dermal layer.",
    whatToExpect: "Following a rejuvenation treatment, your skin will typically look and feel as though you have a mild to moderate sunburn. This erythema (redness) usually resolves within 24–48 hours. Over the next few weeks, as new collagen weaves together, you will notice a significant improvement in pore size, fine lines, acne scarring, and overall skin texture.",
    benefits: ["Dramatically improves skin texture and tone", "Reduces pore size and softens acne scars", "Stimulates long-term collagen production", "Rejuvenates dull, tired skin"],
    treatmentAreas: [
      { name: "Full Face" },
      { name: "Neck & Décolletage" },
      { name: "Acne Scarring (Cheeks/Jaw)" },
      { name: "Hands" },
      { name: "Stretch Marks on Body" }
    ],
    faqs: [
      { question: "How many sessions are recommended?", answer: "For optimal, long-lasting results, we typically recommend a series of 3 to 6 sessions spaced 4-6 weeks apart." },
      { question: "Is microneedling safe for all skin types?", answer: "Yes, microneedling is generally safe for all skin types and colors, as it does not use heat (like lasers do), reducing the risk of hyperpigmentation." },
      { question: "Can I wear makeup after?", answer: "We advise waiting at least 24-48 hours before applying makeup to keep the micro-channels clean and prevent infection." }
    ],
    immersiveMedia: { url: "/woman-enjoying-nature-smiling-with-closed-eyes-SBV-347278761-HD.mp4", type: "video" }
  },
  "advanced-lasers": {
    name: "Advanced Lasers",
    tagline: "Sciton Laser Resurfacing",
    description: "Clinical resurfacing and precise pigmentation correction.",
    image: "https://dermsurgery.net/wp-content/uploads/2024/09/Untitled-design-2024-09-12T105216.382.png",
    secondaryImage: "https://www.drandrewfrankel.com/wp-content/uploads/2023/12/laser-skin-resurfacing-side-effects-dr-frankel-beverly-hills-1.jpg",
    tertiaryImage: "https://sciton.com/wp-content/uploads/2023/02/Screenshot-2023-09-27-15.06-1.jpg",
    overview: "Experience the absolute pinnacle of non-surgical skin correction. Our advanced laser therapies utilize specialized wavelengths of light to highly effectively resurface the skin, erase years of sun damage, reduce stubborn age spots, and correct deep hyperpigmentation without the need for invasive surgical intervention.",
    whyChooseUs: "Our founder is an official trainer for Sciton lasers. When you receive laser treatment at The Salt Ranch, you are being treated by providers who train other medical professionals on the exact science and artistry of these powerful devices.",
    howItWorks: "Laser devices work through 'selective photothermolysis'. The machine emits a precise wavelength of energetic light that is exclusively absorbed by a specific target in your skin (such as melanin in brown spots, or hemoglobin in broken capillaries). As the target absorbs the light, it is heated and safely destroyed. Other lasers target water in the skin to carefully ablate damaged upper layers.",
    whatToExpect: "Depending on whether you receive an ablative or non-ablative laser treatment, downtime can range from zero days to up to a week. You will be provided with specific medical-grade skincare protocols. Pigmentation may darken initially before shedding off after a few days, revealing a remarkably clear complexion.",
    benefits: ["Clears hyperpigmentation and sun damage", "Destroys broken capillaries and redness", "Provides intense ablative or gentle non-ablative resurfacing", "Evens out stubborn mismatched skin tone"],
    treatmentAreas: [
      { name: "Face" },
      { name: "Neck & Chest" },
      { name: "Hands & Arms" },
      { name: "Sun Spots on Body" },
      { name: "Vascular Lesions (Nose/Cheeks)" }
    ],
    subServices: [
      { name: "BBL hero/BBL heroic", time: "15 minutes", description: "BBL is for the correction of pigment, sun damage, aging skin, age spots, collagen stimulation, texture, and more." },
      { name: "Clear V", time: "30 minutes", description: "A laser treatment to help reduce the appearance of spider veins. This treatment reduces the pesky veins on the face and body." },
      { name: "Diva Women's Vaginal Rejuvenation", time: "30 minutes", description: "What does Diva do? Diva treats dryness, pain during intercourse, mild urinary incontinence, and promotes overall vaginal health." },
      { name: "Forever Bare - First time consultation", time: "30 minutes", description: "BBL Forever Bare Dare to be Forever Bare - Reveal beautiful skin! Revolutionary hair removal procedure that is fast, comfortable, and effective." },
      { name: "Forever Bare - Repeat", time: "30 minutes", description: "BBL Forever Bare Dare to be Forever Bare - Reveal beautiful skin! Revolutionary hair removal procedure for maintenance and ongoing results." },
      { name: "Forever Clear/Acne BBL package of 3", time: "15 minutes", description: "Get rid of acne with the speed of light! Forever Clear BBL is a cutting-edge acne treatment that uses the power of light to comfortably and effectively clear acne without creams or medicine." },
      { name: "Halo Treatment", time: "45 minutes", description: "HALO™ precisely targets years of damage to your skin, including: • Wrinkles • Discoloration • Sun Damage • Visible Signs of Aging • Enlarged Pores • Poor Skin Appearance." },
      { name: "Halo+BBL Heroric combo", time: "45 minutes", description: "A powerful combination of Halo and BBL Hero for comprehensive skin rejuvenation." },
      { name: "Micro Laser Peel", time: "30 minutes", description: "A micro laser peel is a laser peel that targets wrinkles, sagging skin, pigment problems, and overall texture." },
      { name: "Moxi", time: "30 minutes", description: "Specifically designed for targeting preventative anti-aging measures, MOXI’s fractionated 1927 nm wavelength leaves you with a glowing and refreshed complexion." },
      { name: "Moxi add hair exosomes", time: "15 minutes", description: "Moxi exosomes straight into your scalp with little to no pain and give your scalp an overhaul at the cellular level." },
      { name: "NanoLaserPeel", time: "30 minutes", description: "NanoLaserPeel removes a thin layer of damaged skin to improve texture and provide a more youthful appearance." },
      { name: "Profractional", time: "60 minutes", description: "A laser resurfacing treatment to help reduce the appearance of scaring and deep lines. Come with a clean face." },
      { name: "Resurfacing", time: "90 minutes", description: "Consultation Required before booking this treatment. Come with a clean face if you want your face to be treated." },
      { name: "Skin Tyte", time: "30 minutes", description: "SkinTyte - Love the skin you're in! As we age, skin loses its youthful firmness and cushion. Especially effective for the neck and jawline." },
      { name: "Triple Stack (Halo Moxi & BBL)", time: "60 minutes", description: "Laser Service that will include Halo, Moxi and BBL for the ultimate skin transformation." }
    ],
    faqs: [
      { question: "Does laser treatment hurt?", answer: "Sensation varies depending on the depth of the laser. Most patients describe it as a warm rubber band snapping against the skin. We use cooling mechanisms and topical numbing to ensure your comfort." },
      { question: "How long is the downtime?", answer: "Non-ablative treatments like BBL typically have zero downtime (just mild redness). Ablative treatments (like Halo or deep resurfacing) may require 3-7 days of social downtime as the skin flakes and heals." },
      { question: "When will I see results?", answer: "Initial results can be seen within a week as the top layers of skin peel, but the most significant improvements from collagen remodeling continue over 3-6 months." }
    ],
    immersiveMedia: { url: "/charming-woman-walking-in-park-wearing-stylish-suit-smiling-positively-portrait-SBV-346645296-HD.mp4", type: "video" }
  },
  "vaginal-rejuvenation": {
    name: "diVa® Vaginal Rejuvenation",
    tagline: "diVa® by Sciton",
    description: "Restoring confidence and comprehensive comfort.",
    image: "https://www.uhhospitals.org/-/media/images/blog/2018/08/tests-every-woman-should-have.jpg",
    secondaryImage: "https://media.meer.com/attachments/fab1026dcd503986811212d6bf4f44b28551991c/store/fill/860/645/95695d4e4c4394fb92cc829a02c7b4ed57dae7e1d0e9a5c2cf9600084c5e/A-bright-woman.jpg",
    tertiaryImage: "https://www.askinclinic.co.uk/wp-content/uploads/2020/02/Beautiful-Woman-11-scaled.jpg",
    overview: "diVa® by Sciton is a premier laser vaginal rejuvenation treatment designed to elevate intimate wellness, comfort, and confidence. Using state-of-the-art hybrid fractional laser technology, diVa® gently stimulates collagen production and tissue renewal to improve vaginal tone, elasticity, and natural lubrication—from the inside out.\n\nThis advanced, non-surgical treatment is ideal for women seeking relief from vaginal dryness, laxity, and intimate changes related to childbirth, menopause, or aging.\n\nMany patients report enhanced comfort, improved intimacy, and a renewed sense of confidence…making diVa® a trusted choice for women who want to feel like themselves again.",
    whyChooseUs: "Ideal for women seeking relief from vaginal dryness, laxity, and intimate changes related to childbirth, menopause, or aging. We provide a completely private, comfortable, and judgement-free environment. Health and wellness extend to all parts of the body, and our practitioners are highly trained in compassionate restorative care.",
    howItWorks: "Using state-of-the-art hybrid fractional laser technology, the treatment gently stimulates collagen production and tissue renewal from the inside out, offering a discreet and comfortable experience.",
    whatToExpect: "An advanced, non-surgical laser treatment designed to improve vaginal tone, elasticity, and natural lubrication. Treatments are performed in-office with minimal downtime, allowing you to return to your daily activities quickly.",
    benefits: ["Improves internal and external tissue elasticity", "Dramatically enhances natural lubrication", "Non-surgical approach with minimal downtime", "Improves mild stress urinary incontinence"],
    treatmentAreas: [
      { name: "Vaginal Canal", description: "Targets the internal wall to stimulate collagen production and lubrication." },
      { name: "Surrounding Tissues", description: "Stimulates tissue renewal around the intimate area." }
    ],
    faqs: [
      { question: "Who is diVa® ideal for?", answer: "Ideal for women seeking relief from vaginal dryness, laxity, and intimate changes related to childbirth, menopause, or aging." },
      { question: "What is the diVa® treatment?", answer: "An advanced, non-surgical laser treatment designed to improve vaginal tone, elasticity, and natural lubrication." },
      { question: "What is the downtime?", answer: "Treatments are performed in-office with minimal downtime, allowing you to return to your daily activities quickly." },
      { question: "Where does the treatment target?", answer: "The treatment targets the vaginal canal and surrounding tissues to stimulate collagen production and tissue renewal." },
      { question: "How does it work?", answer: "Using state-of-the-art hybrid fractional laser technology, the treatment gently stimulates collagen production and tissue renewal from the inside out, offering a discreet and comfortable experience." }
    ],
    immersiveMedia: { url: "/young-woman-walking-on-the-harvested-field-enjoying-time-on-the-farm-wearing-straw--SBV-326128366-HD.mp4", type: "video" }
  },
  "facials-peels": {
    name: "Facials & Peels",
    tagline: "Medical-Grade Exfoliation",
    description: "Bespoke clinical treatments for your unique profile.",
    image: "https://florida-academy.edu/wp-content/uploads/2021/08/types-of-facial-florida-academy-1500x1000.jpg",
    secondaryImage: "https://www.byrdie.com/thmb/w8OFLrEJZWEF-maFGrBkOUv-09M=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/facialsocial-b0bf6073e908414a9630ae86ab345510.png",
    tertiaryImage: "https://sashaclinics.com/wp-content/uploads/2024/08/different-kinds-of-facial-treatments-you-must-know-az-wilson-aesthetics.jpg",
    overview: "Rejuvenate your skin with our customized facials, chemical peels, and advanced microneedling treatments designed to reveal your natural, radiant glow.",
    whyChooseUs: "A facial at The Salt Ranch isn't just a spa surface scrub. We use highly potent, medical-grade ingredients that actively penetrate and change the cellular function of your skin, delivering clinical-level results with a luxurious touch.",
    howItWorks: "Treatments like HydraFacials are non-invasive, multi-step facial treatments that combine cleansing, exfoliation, extraction, hydration, and antioxidant protection in one session. HydraFacials are suitable for all skin types and are known for their ability to improve overall skin health and appearance.",
    whatToExpect: "Facials grant an immediate, visible 'glass skin' glow with zero downtime—perfect right before a big event. Chemical peels, depending on their depth, may result in 3 to 7 days of visible flaking or peeling. We will provide detailed post-care instructions.",
    benefits: ["Deeply cleanses pores and extracts impurities", "Accelerates cellular turnover for fresh skin", "Utilizes medical-grade active ingredients", "Delivers an immediate, visible revitalizing glow"],
    treatmentAreas: [
      { name: "Face" },
      { name: "Neck & Décolletage" },
      { name: "Back (Backcials)" }
    ],
    subServices: [
      { name: "Signature Hydrafacial", time: "45 Minutes", description: "Deeply purify, nourish, and protect the skin through our super serums filled with antioxidants and hyaluronic acid." },
      { name: "Deluxe Hydrafacial", time: "60 Minutes", description: "A refreshing treatment which includes all the essentials of the Signature Hydrafacial while also addressing specific skin concerns using Hydrafacial's super serums to yield visible results. This is coupled with professional strength therapeutic light energy to treat skin from within." },
      { name: "Platinum Hydrafacial", time: "75 Minutes", description: "The ultimate Hydrafacial experience! Begin with soothing lymphatic drainage to reduce puffiness and provide the appearance of lifting and contouring. Next, reveal smooth texture and vibrant skin clarity with a purifying cleanse, gentle chemical peel, and pain-free extractions using patented Vortex-Fusion technology. Finally, targeted super serums and LED therapy enhance results for personalized skin concerns, and the treatment concludes by bathing the skin with nourishing hydration and antioxidants for the ultimate glow and best skin of your life!" },
      { name: "Hydro Glass Facial", time: "Custom", description: "Achieve the ultimate 'glass skin' look with our Hydro Glass Facial. This treatment deeply hydrates, refines pores, and smooths texture for a luminous, translucent complexion." },
      { name: "Dermaplaning Facial", time: "Custom", description: "A manual exfoliation treatment that gently removes dead skin cells and vellus hair (peach fuzz), leaving your skin incredibly smooth and allowing for better product absorption and flawless makeup application." },
      { name: "Joya Annual Skin Cancer Screening", time: "Custom", description: "Early detection is key. We are proud to offer annual skin cancer screenings in partnership with Joya. Ensure your skin's health with a professional examination designed to identify potential issues early." },
      { name: "Elastic Labs Skincare", time: "Retail", description: "Product details coming soon." }
    ],
    faqs: [
      { question: "Will my face literally peel off?", answer: "It depends on the peel! Light enzyme or lactic peels have virtually no visible peeling. Medium-depth TCA or Jessner peels will cause shedding akin to a sunburn peeling for a few days." },
      { question: "Can I get a facial before a big event?", answer: "Absolutely. We can customize a hydrating, glowing facial specifically designed for event-prep that involves zero downtime or redness." },
      { question: "How often should I get a facial?", answer: "We generally recommend a medical-grade facial once a month to maintain cellular turnover and deeply clean pores." }
    ],
    immersiveMedia: { url: "https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=1600&auto=format&fit=crop", type: "image" }
  },
  "wellness": {
    name: "Wellness Services",
    tagline: "Health & Vitality",
    description: "Holistic approaches including IV therapy and vitamin injections for optimal health.",
    image: "https://comprehensive-urology.com/wp-content/uploads/2025/06/BHRT-Hormone-Replacement-Therapy-Credit-AndreyPopov-iStock-1507230049-1024x540.jpg",
    secondaryImage: "https://www.progressivemedicalcenter.com/wp-content/uploads/2022/07/AdobeStock_133216465-1800x1197.jpeg",
    tertiaryImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
    overview: "Our wellness services are designed to support your overall health and vitality, helping you feel your best from the inside out. From hormone optimization to nutrient injections, our treatments are tailored to meet your unique wellness goals.",
    whyChooseUs: "As advocates of progressive and holistic medicine, we go beyond treating the surface. We provide the internal building blocks your body needs to correct imbalances, ensuring the longevity and brilliance of your overall health and well-being.",
    howItWorks: "Treatments like Bioidentical hormone replacement therapy help balance hormone levels to directly address systemic issues. Vitamin and Nutrient Injections provide immediate therapeutic doses to support metabolism and energy directly into your system.",
    whatToExpect: "These are quick and effective treatments. Injections take mere moments but provide sustained benefits. Hormone therapy and weight management plans involve careful consultation and progressive treatment plans to promote healthy, sustainable results.",
    benefits: ["Boosts energy, metabolism, and longevity", "Improves overall health and vitality", "Helps regulate appetite and promote weight loss", "Supports mental clarity and balances mood"],
    treatmentAreas: [
      { name: "Hormone Optimization" },
      { name: "Metabolism & Weight Management" },
      { name: "Internal Vitality" }
    ],
    subServices: [
      { name: "Bioidentical Hormone Therapy", time: "Custom", description: "Bioidentical hormone replacement therapy helps balance hormone levels, improving energy, mood, and overall well-being. This personalized treatment can address symptoms of hormone imbalance, such as fatigue, weight gain, and decreased libido, promoting optimal health and vitality." },
      { name: "B12 Shot", time: "15 Minutes", description: "Our B12 injections boost energy levels, enhance metabolism, and support mental clarity. Ideal for those experiencing fatigue or looking to improve overall wellness, B12 injections provide a quick and effective way to maintain peak performance." },
      { name: "Super Skinny Shot", time: "15 Minutes", description: "The Super Skinny Shot is a powerful combination of B vitamins, amino acids, and other nutrients designed to enhance metabolism, promote fat loss, and increase energy." },
      { name: "Super Lipo B Plus", time: "15 Minutes", description: "A potent mix of lipotropic agents, B vitamins, and other essential nutrients that help accelerate fat metabolism, support liver function, and increase energy levels. Ideal for those seeking a boost in their weight loss journey and overall health." },
      { name: "Tirzepatide Injections", time: "Custom", description: "Tirzepatide is a prescription medication used for weight management, helping to regulate appetite and promote healthy, sustainable weight loss. When combined with a healthy diet and exercise, Tirzepatide injections can be an effective tool for achieving and maintaining your weight loss goals." }
    ],
    faqs: [
      { question: "What is Bioidentical Hormone Therapy?", answer: "Bioidentical hormones are identical in molecular structure to the hormones women and men make in their bodies. It's used to balance hormones, relieving symptoms from menopause, aging, and fatigue." },
      { question: "Are B12 and Skinny shots safe to combine?", answer: "Our practitioners uniquely tailor our vitamin and nutrient injections to your specific goals and will ensure all combinations and doses are perfectly safe for your biology." },
      { question: "How does Tirzepatide help with weight loss?", answer: "Tirzepatide targets specific receptors in the body that regulate appetite and food intake, helping you feel fuller longer and supporting sustainable weight management when used as directed." }
    ],
    immersiveMedia: { url: "/portrait-of-an-elegant-lady-SBV-311126267-HD.mp4", type: "video" }
  },
  "exosome-hair-injection": {
    name: "Exosome Hair Injection",
    tagline: "Revitalize Your Hair",
    description: "Experience the future of hair restoration.",
    image: "https://bionixclinic.com/wp-content/uploads/2024/08/exosome-therapy-hair-loss-dubai-1.png",
    secondaryImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
    tertiaryImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop",
    overview: "Experience the future of hair restoration with our Exosome Hair Injection therapy. This non-invasive procedure targets the root causes of hair loss, promoting healthier, fuller hair from the inside out.\n\nExosomes are powerful extracellular vesicles that contain growth factors, proteins, and genetic material. When injected into the scalp, they communicate with your hair follicles, signaling them to regenerate, repair, and enter the active growth phase.\n\nWhether you're experiencing early signs of thinning or seeking to improve overall hair density, exosome therapy offers a safe, effective, and natural-looking solution without the downtime of surgical procedures.",
    whyChooseUs: "Ideal for both men and women experiencing thinning hair or early hair loss, we offer a safe, non-surgical alternative to hair transplants with minimal discomfort and no significant downtime.",
    howItWorks: "Exosomes act as master communicators. When applied or injected into the scalp, they signal dormant hair follicles to reawaken, regenerate, and enter the active growth phase via proteins and growth factors.",
    whatToExpect: "A highly specialized, clinical approach focusing on increasing hair thickness and overall density while improving the health and vitality of your scalp.",
    benefits: ["Reawakens dormant hair follicles", "Increases hair thickness and density", "Extends the hair growth cycle", "Safe, non-surgical alternative with minimal downtime"],
    treatmentAreas: [
      { name: "Scalp" },
      { name: "Hair Follicles" }
    ],
    faqs: [
      { question: "What are exosomes?", answer: "Exosomes are powerful extracellular vesicles that contain growth factors, proteins, and genetic material. They signal your hair follicles to regenerate and repair." },
      { question: "Does it hurt?", answer: "We aim to make the procedure as comfortable as possible, offering a safe and virtually painless non-surgical alternative to transplants." },
      { question: "When will I see results?", answer: "While timelines vary, most patients see an improvement in hair density and thickness continuously over a period of 2 to 3 months as follicles re-enter the growth phase." }
    ],
    immersiveMedia: { url: "/portrait-of-an-elegant-lady-SBV-311126267-HD.mp4", type: "video" }
  },
  "prp": {
    name: "PRP Therapy",
    tagline: "Natural Rejuvenation",
    description: "Harness the power of your body's own growth factors with Platelet-Rich Plasma.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTesXFDTCXb6W9gZkmcN7eFVBXeagON4YC4Mg&s",
    secondaryImage: "https://images.unsplash.com/photo-1616394584738-fc6e612e71c9?q=80&w=800&auto=format&fit=crop",
    tertiaryImage: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800&auto=format&fit=crop",
    overview: "Harness the power of your body's own growth factors with Platelet-Rich Plasma (PRP) therapy. Rejuvenate your skin, stimulate collagen, and enhance your natural beauty.",
    whyChooseUs: "We utilize advanced processing techniques and top-tier equipment to extract the most potent and pure PRP, maximizing your results and enhancing your natural beauty in a safe, clinical environment.",
    howItWorks: "Nano PRP takes regenerative medicine to the next level. By processing PRP into smaller, more potent particles, we can deliver growth factors more effectively to targeted areas. This advanced technique is ideal for delicate areas like the under-eyes and fine lines.",
    whatToExpect: "A simple blood draw is processed to extract your plasma. The concentrated PRP is then topically applied during procedures like microneedling, or injected into targeted areas, providing subtle yet powerful rejuvenation.",
    benefits: ["Stimulates your body's natural collagen production", "Rejuvenates and smooths the skin naturally", "Improves under-eye hollowing and fine lines", "Enhances overall volume and skin texture"],
    treatmentAreas: [
      { name: "Under-eye area" },
      { name: "Fine lines and wrinkles" },
      { name: "Full face" }
    ],
    subServices: [
      { name: "Nano PRP", time: "Custom", description: "Takes regenerative medicine to the next level. By processing PRP into smaller, more potent particles, we can deliver growth factors more effectively to targeted areas. Ideal for delicate areas like the under-eyes and fine lines, providing subtle yet powerful rejuvenation." }
    ],
    faqs: [
      { question: "What is PRP?", answer: "Platelet-Rich Plasma (PRP) uses a concentration of your own blood platelets, containing essential growth factors to promote tissue repair and collagen production." },
      { question: "Is Nano PRP different?", answer: "Yes. Nano PRP processes PRP into smaller, more potent particles, allowing more effective delivery of growth factors, particularly in delicate areas like the under-eyes." }
    ],
    immersiveMedia: { url: "/young-woman-walking-on-the-harvested-field-enjoying-time-on-the-farm-wearing-straw--SBV-326128366-HD.mp4", type: "video" }
  }
};

export function ProcedurePage() {
  const { id } = useParams<{ id: string }>();
  
  if (!id || !proceduresData[id]) {
    return (
      <div className="min-h-screen py-40 text-center flex flex-col items-center border-b border-primary/10">
        <h1 className="font-serif text-4xl text-primary mb-4">Procedure Not Found</h1>
        <Link to="/" className="text-primary underline uppercase tracking-widest text-xs font-semibold">Return Home</Link>
      </div>
    );
  }

  const procedure = proceduresData[id];

  return (
    <main className="w-full bg-[#f8f7f5] pb-0">
      
      {/* 1. Hero Section - Full Page Immersive Background */}
      <section className="relative w-full h-[80vh] min-h-[700px] flex items-center justify-center overflow-hidden">
        {procedure.heroVideo ? (
          <video 
            src={procedure.heroVideo}
            autoPlay 
            loop 
            muted 
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <img 
            src={procedure.image} 
            alt={procedure.name} 
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        
        {/* Elegant moody gradient overlay for text legibility and luxury feel */}
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1e1d]/90 via-[#1a1e1d]/40 to-transparent"></div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pt-32 text-center flex flex-col items-center">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="font-sans text-[11px] md:text-xs tracking-[0.4em] text-white/80 font-medium uppercase mb-6 block"
          >
            {procedure.tagline}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-6xl md:text-8xl lg:text-[7rem] leading-[0.9] text-white mb-8 drop-shadow-2xl"
          >
            {procedure.name}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed mb-12"
          >
            {procedure.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <a 
              href="https://shelbiaesthetics.myaestheticrecord.com/online-booking" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center justify-center bg-transparent border border-white/40 text-white font-sans text-[11px] md:text-xs font-semibold tracking-[0.2em] uppercase px-12 md:px-14 py-4 md:py-5 rounded-none hover:bg-white hover:text-black transition-all duration-500 backdrop-blur-sm"
            >
              Book Your Consultation
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. Overview Section - Split Layout */}
      <section className="py-24 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[2rem] rounded-tr-[10rem] overflow-hidden relative shadow-2xl">
              <img src={procedure.secondaryImage} alt="Treatment Overview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-primary/10"></div>
            </div>
            {/* Decorative Frame */}
            <div className="absolute -inset-4 border border-[#b09977]/30 rounded-[2.5rem] rounded-tr-[10.5rem] -z-10 hidden md:block"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-primary mb-6 leading-tight">
              Procedure<br/>
              <span className="italic text-[#b09977]">Overview</span>
            </h2>
            <div className="w-12 h-px bg-[#b09977]/50 mb-8"></div>
            <p className="text-ink/80 text-lg md:text-xl font-light leading-relaxed mb-8">
              {procedure.overview}
            </p>
            <a 
              href="https://shelbiaesthetics.myaestheticrecord.com/online-booking" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-3 text-primary font-semibold hover:text-[#b09977] transition-all text-xs uppercase tracking-widest group/btn border-b border-primary/30 pb-1"
            >
              Book This Treatment <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* 3. The Science & Experience - Animated Light Panel */}
      <section className="bg-base py-24 md:py-32 px-6 lg:px-12 relative overflow-hidden">
        
        {/* Animated Gradients */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <motion.div 
            animate={{ 
              x: ["0%", "-15%", "0%"],
              y: ["0%", "15%", "0%"],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-[20%] -left-[10%] w-[70%] h-[80%] bg-[#b09977]/10 rounded-full blur-[120px]"
          />
          <motion.div 
            animate={{ 
              x: ["0%", "15%", "0%"],
              y: ["0%", "-15%", "0%"],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-[20%] -right-[10%] w-[60%] h-[70%] bg-primary/5 rounded-full blur-[120px]"
          />
        </div>

        {/* Animated Subtle Noise Texture */}
        <motion.div 
          animate={{ backgroundPosition: ["0% 0%", "10% 10%"] }}
          transition={{ duration: 30, repeat: Infinity, repeatType: "mirror", ease: "linear" }}
          className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-40 mix-blend-multiply pointer-events-none z-0"
        ></motion.div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 md:p-14 bg-white/60 border border-white/40 rounded-[2.5rem] rounded-br-none backdrop-blur-md shadow-2xl shadow-primary/5"
          >
            <h3 className="flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.2em] font-semibold text-[#b09977] mb-6">
              <span className="w-8 h-px bg-[#b09977]"></span> Section 01
            </h3>
            <h2 className="font-serif text-3xl md:text-4xl mb-6 text-primary">How It Works</h2>
            <p className="text-ink/80 font-light leading-relaxed text-lg">
              {procedure.howItWorks}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-10 md:p-14 bg-white/60 border border-white/40 rounded-[2.5rem] rounded-tl-none backdrop-blur-md shadow-2xl shadow-primary/5"
          >
            <h3 className="flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.2em] font-semibold text-[#b09977] mb-6">
              <span className="w-8 h-px bg-[#b09977]"></span> Section 02
            </h3>
            <h2 className="font-serif text-3xl md:text-4xl mb-6 text-primary">What To Expect</h2>
            <p className="text-ink/80 font-light leading-relaxed text-lg">
              {procedure.whatToExpect}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Immersive Visual Break - Full Bleed Parallax */}
      {procedure.immersiveMedia && (
        <section className="relative w-full h-[60vh] md:h-[70vh] min-h-[500px] overflow-hidden">
          {procedure.immersiveMedia.type === 'video' ? (
            <video 
              src={procedure.immersiveMedia.url} 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div 
              className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat bg-fixed"
              style={{ backgroundImage: `url(${procedure.immersiveMedia.url})` }}
            />
          )}
          {/* Subtle overlay with blur */}
          <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-black/10 backdrop-blur-[4px]"></div>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <h2 className="font-serif text-4xl md:text-6xl drop-shadow-lg mb-4">Artistry in Aesthetics</h2>
              <div className="w-16 h-px bg-white/60 mx-auto"></div>
            </motion.div>
          </div>
        </section>
      )}

      {/* 4. Benefits Grid */}
      <section className="py-24 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[#b09977] mb-4">Patient Outcomes</h3>
          <h2 className="font-serif text-4xl md:text-5xl text-primary">Treatment <span className="italic text-[#b09977]">Benefits</span></h2>
        </div>
        
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {procedure.benefits.map((benefit, i) => (
            <motion.li 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col p-8 bg-white rounded-3xl border border-primary/5 shadow-sm text-center items-center justify-center relative overflow-hidden group hover:shadow-xl hover:border-[#b09977]/30 transition-all duration-500"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              <span className="text-[#b09977] font-serif italic text-4xl mb-4 relative z-10">0{i+1}</span>
              <span className="text-ink/80 text-[14px] leading-relaxed relative z-10">{benefit}</span>
            </motion.li>
          ))}
        </ul>
      </section>

      {/* Sub Services specific to this procedure (if any exist) */}
      {procedure.subServices && procedure.subServices.length > 0 && (
        <section className="bg-white py-24 md:py-32 px-6 lg:px-12 border-y border-primary/5">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20 lg:mb-24">
              <span className="font-sans font-semibold tracking-[0.2em] text-[10px] md:text-xs text-[#b09977] uppercase mb-4 block">
                Targeted Protocols
              </span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-tight">
                Our <span className="italic text-[#b09977]">{procedure.name}</span> Services
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 lg:gap-y-16">
              {procedure.subServices.map((service, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  className="flex flex-col group"
                >
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-primary/10">
                    <h3 className="font-serif text-2xl text-primary group-hover:text-[#b09977] transition-colors">{service.name}</h3>
                    <span className="font-sans text-[10px] font-semibold tracking-widest text-primary/60 uppercase bg-base px-3 py-1 rounded-full whitespace-nowrap ml-4">
                      {service.time}
                    </span>
                  </div>
                  <p className="text-ink/70 text-[15px] leading-relaxed mb-6 flex-grow">
                    {service.description}
                  </p>
                  <a 
                    href="https://shelbiaesthetics.myaestheticrecord.com/online-booking" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary font-sans text-xs tracking-[0.15em] font-semibold uppercase group-hover:text-[#b09977] transition-colors w-fit"
                  >
                    Learn More <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Showcases (e.g. Neurotoxins or Fillers) */}
      {procedure.showcases && procedure.showcases.cards && procedure.showcases.cards.length > 0 && (
        <section className="py-24 md:py-32 px-6 lg:px-12 bg-white">
          <div className="max-w-7xl mx-auto">
             <div className="text-center mb-16">
              <span className="font-sans font-semibold tracking-[0.2em] text-[10px] md:text-xs text-[#b09977] uppercase mb-4 inline-block">
                {procedure.showcases.subtitle}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-primary leading-tight">
                {procedure.showcases.title.split(' ').slice(0, -1).join(' ')} <span className="italic text-[#b09977]">{procedure.showcases.title.split(' ').pop()}</span>
              </h2>
            </div>
            
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${procedure.showcases.cards.length % 3 === 0 ? 'lg:grid-cols-3' : procedure.showcases.cards.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
              {procedure.showcases.cards.map((brand, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-base rounded-2xl p-8 flex flex-col items-center text-center shadow-sm border border-primary/5 hover:shadow-lg transition-all"
                >
                  <h3 className="font-serif text-3xl text-primary mb-2">{brand.name}</h3>
                  <span className="font-sans text-[10px] uppercase tracking-widest text-[#b09977] font-semibold mb-6 block w-full border-b border-primary/10 pb-4">
                    {brand.tagline}
                  </span>
                  <p className="text-ink/80 text-sm font-light leading-relaxed flex-grow mb-8">
                    {brand.description}
                  </p>
                  <ul className="mb-8 w-full text-left space-y-2">
                    {brand.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                         <Check className="w-4 h-4 text-[#b09977] shrink-0 mt-0.5" />
                         <span className="text-sm text-ink/70">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a 
                    href="https://shelbiaesthetics.myaestheticrecord.com/online-booking" 
                    target="_blank"  
                    rel="noopener noreferrer"
                    className="w-full text-center py-4 border border-primary text-primary font-sans text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-primary hover:text-white transition-colors"
                  >
                    Book {brand.name}
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Comparison Table */}
            {procedure.comparisonTable && (
              <div className="mt-24 max-w-4xl mx-auto">
                 <div className="text-center mb-10">
                    <h3 className="font-serif text-3xl md:text-4xl text-primary mb-3">{procedure.comparisonTable.title}</h3>
                    <p className="text-ink/60 font-light">{procedure.comparisonTable.subtitle}</p>
                 </div>
                 <div className="w-full overflow-x-auto rounded-xl border border-primary/10 shadow-sm">
                   <table className="w-full text-left border-collapse min-w-[800px]">
                     <thead>
                       <tr className="bg-primary text-white font-sans text-xs uppercase tracking-wider">
                         <th className="p-5 font-semibold w-1/5 whitespace-nowrap">Feature</th>
                         {procedure.comparisonTable.headers.map((header, i) => (
                           <th key={i} className="p-5 font-semibold text-center w-1/5">{header}</th>
                         ))}
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-primary/10 bg-white">
                       {procedure.comparisonTable.rows.map((row, rIdx) => (
                         <tr key={rIdx} className="hover:bg-base/30 transition-colors">
                           <td className="p-5 font-sans font-medium text-primary md:text-[15px]">{row.feature}</td>
                           {row.values.map((val, vIdx) => (
                             <td key={vIdx} className="p-5 text-center text-ink/70 font-light text-[15px]">{val}</td>
                           ))}
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. Treatment Areas - Huge Grid Feature */}
      <section className="bg-[#E5E3DC] py-24 md:py-32 px-6 lg:px-12 border-y border-white/40 shadow-inner">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[#b09977] mb-4">Precision Targets</h3>
            <h2 className="font-serif text-4xl md:text-5xl text-primary">Treatment <span className="italic text-[#b09977]">Areas</span></h2>
          </div>
          
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {procedure.treatmentAreas.map((area, idx) => (
              <motion.li 
                key={idx} 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-4 bg-white p-6 rounded-2xl shadow-sm border border-primary/5 hover:border-[#b09977]/30 transition-colors"
              >
                <div className="bg-[#b09977]/10 p-2.5 rounded-full shrink-0 mt-0.5">
                  <Check className="w-5 h-5 text-[#b09977]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-primary font-medium text-[16px] mb-1">{area.name}</span>
                  {area.description && (
                    <span className="text-ink/60 font-light text-sm">{area.description}</span>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Why Choose Us - Image Right */}
      <section className="bg-white py-24 md:py-32 px-6 lg:px-12 border-b border-primary/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 flex flex-col text-left space-y-12"
          >
            <div>
              <h2 className="font-serif text-3xl md:text-5xl text-primary mb-6">Why Choose <br/><span className="italic text-[#b09977]">The Salt Ranch</span></h2>
              <div className="w-12 h-px bg-[#b09977]/50 mb-6"></div>
              <p className="text-ink/80 text-lg font-light leading-relaxed">
                {procedure.whyChooseUs}
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[3/4] md:aspect-square lg:aspect-[3/4] rounded-t-full rounded-b-3xl overflow-hidden relative shadow-2xl">
              <img src={procedure.tertiaryImage} alt="Clinical Care" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-[#b09977]/20 rounded-full z-[-1] blur-2xl"></div>
          </motion.div>

        </div>
      </section>

      {/* 7. FAQs Accordion */}
      <section className="py-24 md:py-32 px-6 lg:px-12 bg-base">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[#b09977] mb-4">Patient Education</h3>
            <h2 className="font-serif text-4xl md:text-5xl text-primary">Frequently Asked <span className="italic text-[#b09977]">Questions</span></h2>
          </div>
          
          <div className="flex flex-col gap-4">
            {procedure.faqs.map((faq, index) => (
              <FaqAccordionItem key={index} faq={faq} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA Strip - Strong Contrast with Primary Footer */}
      <section className="bg-[#f8f7f5] text-primary py-24 md:py-32 px-6 text-center border-t border-primary/10 relative overflow-hidden">
        {/* Subtle texture for luxury feel */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-30 mix-blend-multiply pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-[#b09977]/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-3xl mx-auto flex flex-col items-center relative z-10">
          <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">
            Ready to begin your <br/>
            <span className="italic text-[#b09977]">revitalization journey?</span>
          </h2>
          <p className="text-ink/80 text-lg font-light mb-12">
            Schedule a complimentary consultation with our clinical experts to discuss your personalized treatment plan.
          </p>
          <a 
            href="https://shelbiaesthetics.myaestheticrecord.com/online-booking" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center justify-center bg-primary text-white font-sans text-xs font-semibold tracking-[0.2em] uppercase px-12 py-5 rounded-none border border-primary hover:bg-transparent hover:text-primary transition-all duration-300"
          >
            Book Consultation
          </a>
        </div>
      </section>

    </main>
  );
}

function FaqAccordionItem({ faq }: { faq: FAQ }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      initial={false}
      className={`border ${isOpen ? 'border-[#b09977]/50 shadow-md' : 'border-primary/10'} rounded-2xl overflow-hidden bg-white hover:border-[#b09977]/40 transition-all duration-300`}
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left px-6 md:px-8 py-6 flex items-center justify-between gap-6"
      >
        <span className={`font-serif text-xl md:text-2xl transition-colors ${isOpen ? 'text-[#b09977]' : 'text-primary'}`}>
          {faq.question}
        </span>
        <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-[#b09977]/10' : 'bg-primary/5'}`}>
          <ChevronDown className={`w-5 h-5 transition-transform duration-500 ${isOpen ? 'rotate-180 text-[#b09977]' : 'text-primary/50'}`} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
          >
            <div className="px-6 md:px-8 pb-8 pt-2 text-ink/70 font-light text-lg leading-relaxed border-t border-primary/5">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
