/** Copy and route links used across the Drimod marketing site. */

export const APP_URL = "https://www.drimod.tech";
export const LINKS = {
  login: `${APP_URL}/auth/login`,
  signup: `${APP_URL}/auth/signup`,
};

export const NAV = [
  { label: "How it works", href: "#how-it-works" },
  { label: "For buyers", href: "#for-buyers" },
  { label: "For vendors", href: "#for-vendors" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

export const HEADER_CTA = { login: "Log in", signup: "Get started" };

export const HERO = {
  trust: "Verified buyers and vendors",
  title: "Avoid social media vendor scams.",
  lead: "Pay with a Pay ID. Drimod holds the money until you confirm delivery.",
  primary: "Create free account",
  secondary: "See how it works",
  chips: ["Money held in escrow", "Vendor paid after delivery", "Released only with your OTP"],
  demo: {
    payId: "829I56T",
    amount: "₦1,000,000",
  },
};

export const HOW = {
  kicker: "How it works",
  title: "Buy and sell safely in four simple steps.",
  sub: "No app juggling and no back-and-forth. Everything happens around one Pay ID.",
  steps: [
    {
      title: "Vendor creates a Pay ID",
      body: "Add the item, price and photos, then share the Pay ID link or QR code in chat.",
    },
    {
      title: "Buyer pays into escrow",
      body: "The buyer pays with the Pay ID. Drimod holds the money, and the vendor is told it is secured.",
    },
    {
      title: "Deliver and confirm",
      body: "The vendor delivers. The buyer shares the delivery OTP to confirm everything arrived.",
    },
    {
      title: "Vendor gets paid",
      body: "Funds are released to the vendor's account, minus a small commission.",
    },
  ],
};

export const BUYERS = {
  kicker: "For buyers",
  title: "Pay any vendor with confidence.",
  sub: "You never hand money straight to a stranger. It stays with Drimod until you have the item in your hands.",
  points: [
    {
      title: "Free to use, with no fees on your side",
      body: "You pay the price of the item and nothing extra. No hidden charges.",
    },
    {
      title: "Money locked until delivery",
      body: "The vendor only gets paid after you confirm with your one-time code.",
    },
    {
      title: "Something wrong? Open a dispute",
      body: "Funds stay on hold while our team reviews your evidence. Refunds go back to your bank.",
    },
  ],
  cta: "Pay with a Pay ID",
};

export const VENDORS = {
  kicker: "For vendors",
  title: "Win the customers who were afraid to pay first.",
  sub: "Show buyers the money is already safe before you ship. Fewer “is this real?” chats, more completed sales.",
  points: [
    {
      title: "A Pay ID for every sale",
      body: "Create one in under a minute and share it in any chat. Cancel it if the buyer hasn't paid.",
    },
    {
      title: "Ship knowing you'll be paid",
      body: "You see when the payment is secured, and when delivery is confirmed.",
    },
    {
      title: "Every payout has a receipt",
      body: "Track every transaction, payout and commission from one dashboard.",
    },
  ],
  cta: "Start selling",
};

export const PROTECTION = {
  kicker: "Built-in protection",
  title: "Every naira has a status you can see.",
  sub: "A live timeline shows exactly where the transaction stands, for the buyer, the vendor and our admin team. No guessing, no “I already sent it”.",
  chips: ["Funds held in escrow", "OTP-gated release", "Admin-reviewed disputes"],
};

export const PRICING = {
  kicker: "Pricing",
  title: "Simple pricing. Buyers pay nothing.",
  sub: "Vendors pay 3% per completed sale, capped at ₦5,000. No sign-up fee, no monthly fee and no hidden charges. Try your own numbers below.",
  label: "How much is the item?",
  placeholder: "Enter amount",
  sliderLabel: "Item price",
  rangeMin: "₦0",
  rangeMax: "₦5,000,000 max",
  maxError: "Maximum per transaction is ₦5,000,000.",
  receive: "You receive",
  capBadge: "FEE CAP APPLIED",
  rows: { amount: "Transaction amount", fee: "Commission", rate: "Effective rate" },
  fine: "Cap reached at ₦166,667. Final fee appears on your receipt.",
};

export const FAQ = {
  kicker: "FAQ",
  title: "Questions, answered.",
  intro: "Still unsure? Reach us at",
  tabs: [
    { id: "general", label: "General" },
    { id: "buyers", label: "Buyers" },
    { id: "vendors", label: "Vendors" },
  ],
  items: [
    {
      q: "Is Drimod free for buyers?",
      tags: ["buyers"],
      a: "Yes. Buyers pay the price of the item and nothing extra. Vendors pay the commission when a sale completes.",
    },
    {
      q: "What happens to my money after I pay?",
      tags: ["general", "buyers"],
      a: "It is held in escrow by Drimod. The vendor is only paid once you confirm delivery with the one-time code.",
    },
    {
      q: "What if the item never arrives or is not as described?",
      tags: ["general", "buyers"],
      a: "Open a dispute before the payment is released. Both sides share their evidence and the Drimod team reviews the case.",
    },
    {
      q: "When does the vendor get paid?",
      tags: ["vendors"],
      a: "As soon as the buyer confirms delivery. If no issue is raised, funds are released automatically after the dispute window.",
    },
    {
      q: "Where can I use Drimod?",
      tags: ["general", "vendors"],
      a: "Anywhere you sell. Create a Pay ID, then share it on Instagram, WhatsApp, TikTok, Facebook or any chat.",
    },
    {
      q: "Is there a limit per transaction?",
      tags: ["general", "buyers", "vendors"],
      a: "Yes, a single protected transaction can be up to ₦5,000,000.",
    },
    {
      q: "How much does Drimod cost vendors?",
      tags: ["vendors"],
      a: "3% per completed sale, capped at ₦5,000. No sign-up fee, no monthly fee and no hidden charges.",
    },
    {
      q: "Can I cancel a Pay ID?",
      tags: ["vendors"],
      a: "Yes. You can cancel a Pay ID if the buyer hasn't paid.",
    },
  ],
};

/* Mobile app "coming soon" section. */
export const APP = {
  kicker: "iOS & Android",
  title: "The Drimod app is coming soon.",
  sub: "We're bringing Drimod to iPhone and Android. Until then, everything works in your phone's browser.",
  appStore: { top: "Coming soon on", name: "App Store" },
  playStore: { top: "Coming soon on", name: "Play Store" },
};

export const FOOTER = {
  about:
    "Drimod is operated by Dremci Limited, a company registered in Nigeria, and Dremci Inc., a Delaware corporation in the United States.",
  address: "294 Herbert Macaulay Way, Yaba, Lagos",
  social: [
    { label: "Facebook", href: "https://facebook.com/usedrimod" },
    { label: "Instagram", href: "https://instagram.com/usedrimod" },
    { label: "TikTok", href: "https://www.tiktok.com/@usedrimod" },
    { label: "X", href: "https://twitter.com/usedrimod" },
    { label: "LinkedIn", href: "https://linkedin.com/company/usedrimod" },
    { label: "YouTube", href: "https://www.youtube.com/@usedrimod" },
  ],
  product: {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  company: { title: "Company", privacy: "Privacy Policy", terms: "Terms of Service", support: "Support" },
  copyright: "© 2026 Dremci Inc. All rights reserved.",
};

export const SUPPORT = {
  title: "Contact support",
  sub: "We are here to help with payments, deliveries and disputes.",
  emailLabel: "Email",
  email: "hello@drimod.tech",
  send: "Send an email",
  close: "Close",
};
