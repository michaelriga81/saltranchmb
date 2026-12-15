// December 2026 promotions — mirrors the current specials on shelbiaestheticswellness.com.
// Update this one file each month; the homepage section, specials page and nav banner all read from it.

export const BOOKING_URL = "https://shelbiaesthetics.myaestheticrecord.com/online-booking";
export const PHONE_DISPLAY = "(281) 757-3250";
export const PHONE_HREF = "tel:+12817573250";

export const PROMO_MONTH = "December";

export const glowExperience = {
  eyebrow: "New Patients Only",
  name: "The Shelbi Glow Experience",
  price: 399,
  tagline: "Your first step toward your best skin.",
  includes: [
    "Personalized skin consultation",
    "Advanced skin analysis",
    "Customized microneedling treatment with a skin booster",
    "ExoBlanc post-treatment skincare gift (spray)",
    "Personalized 90-day skin plan",
    "$50 credit toward your next treatment of $400 or more",
  ],
};

export const laserSpecials: { name: string; price: number; note?: string }[] = [
  { name: "BBL / Nano Laser Peel", price: 850, note: "Face & Neck" },
  { name: "BBL / Halo", price: 1650, note: "Add neck +$500" },
  { name: "Tribrid", price: 1900, note: "Add neck +$500" },
  { name: "Density", price: 2200, note: "Face & Neck" },
  { name: "Full Facial Balancing", price: 3800 },
];

export const laserBonus = {
  title: "FREE ExoBlanc Skincare",
  detail: "One select piece with any laser special",
};

export const promoFinePrint =
  "Offers cannot be combined with any other promotions, discounts, or special offers.";

export const formatPrice = (n: number) => `$${n.toLocaleString("en-US")}`;

export const GIFT_CARD_URL = "https://www.shelbiaestheticswellness.com/shop/gift-cards";

/** Holiday gift card specials: pay `price`, receive `value`. */
export const giftCardSpecials: { price: number; value: number; image: string }[] = [
  { price: 250, value: 300, image: "/gift-cards/holiday-gift-card-250.webp" },
  { price: 500, value: 600, image: "/gift-cards/holiday-gift-card-500.png" },
  { price: 800, value: 1000, image: "/gift-cards/holiday-gift-card-800.webp" },
];
