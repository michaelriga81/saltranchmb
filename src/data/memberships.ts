// Membership plans, matching shelbiaestheticswellness.com/membership.

export type Perk = { label: string; text: string; note?: string };

export const FOREVER_FRESH_INITIAL_FEE = 199;

const foreverFreshCommon: Perk[] = [
  { label: "4 Tox a Year", text: "Every 90 days, 64 units upper face", note: "Choose Daxxify or Jeuveau" },
  { label: "Extra Areas", text: "10% off each area after", note: "Cannot be banked" },
  { label: "Skin Care", text: "10% off" },
  { label: "Quarterly", text: "Nano Laser Peel or ClearSilk", note: "Use it or lose it" },
];

export const foreverFreshTiers: { tier: string; price: number; perks: Perk[] }[] = [
  {
    tier: "Gold",
    price: 199,
    perks: [
      ...foreverFreshCommon,
      { label: "Laser Hair Removal", text: "6-treatment series, 1 area", note: "Lips, sideburns or chin" },
      { label: "Annually", text: "1 SkinPen with 1 Elastic Lab booster" },
    ],
  },
  {
    tier: "Elite",
    price: 250,
    perks: [
      ...foreverFreshCommon,
      {
        label: "Laser Hair Removal",
        text: "12-treatment series, choose one:",
        note: "2 small areas, 6 each (lips, sideburns, chin) | 1 large area (underarms or bikini)",
      },
      { label: "Annually", text: "1 BBL or Moxi", note: "Redeemable after 6 months of membership" },
      { label: "SkinPen", text: "2 treatments with Crystal Rose" },
    ],
  },
];

const perkLine = (p: Perk) => `${p.label}: ${p.text}${p.note ? ` (${p.note})` : ""}`;
const contactDetails = ["Contact us for full details on this membership tier."];

export type MembershipPlan = {
  name: string;
  subtitle?: string;
  price: string;
  fee?: number;
  highlight?: boolean;
  details: string[];
};

export const membershipPlans: MembershipPlan[] = [
  { name: "Give Me Everything", price: "159.00", details: contactDetails },
  { name: "Good Skin Club", subtitle: "Pink Tier", price: "150.00", details: contactDetails },
  {
    name: "Forever Fresh Club",
    subtitle: "Gold",
    price: "199.00",
    fee: FOREVER_FRESH_INITIAL_FEE,
    details: foreverFreshTiers[0].perks.map(perkLine),
  },
  {
    name: "Forever Fresh Club",
    subtitle: "Elite",
    price: "250.00",
    fee: FOREVER_FRESH_INITIAL_FEE,
    details: foreverFreshTiers[1].perks.map(perkLine),
  },
  { name: "The Wellness Base", price: "149.00", details: contactDetails },
  { name: "Beauty+Biohacking", price: "325.00", highlight: true, details: contactDetails },
];
