export const SITE = {
  name: "SAFFRON & STONE",
  shortName: "Saffron & Stone",
  tagline: "A Taste Worth Remembering.",
  supporting:
    "Discover thoughtfully crafted flavours, beautiful presentation, and an unforgettable dining experience.",
  description:
    "SAFFRON & STONE is a fictional modern Indian fine-dining restaurant created as a NEXORA portfolio demo.",
  phoneDisplay: "+91 82874 42290",
  phoneRaw: "8287442290",
  phoneHref: "tel:+918287442290",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://saffron-and-stone.example",
} as const;

export const DEMO_RESERVATION_NOTICE =
  "Demo Reservation: This form is for demonstration purposes only. No real table has been booked.";

export const PLACEHOLDERS = {
  address: "[Address placeholder — to be supplied by the restaurant]",
  email: "[Email placeholder — to be supplied by the restaurant]",
  hours: "[Opening hours placeholder — to be confirmed by the restaurant]",
};

export type NavChild = { label: string; href: string; description?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Our Story",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about", description: "The concept behind the table" },
      { label: "Our Chefs", href: "/chefs", description: "Demo chef profiles" },
      { label: "Customer Reviews", href: "/reviews", description: "Demo testimonials" },
    ],
  },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  {
    label: "Private Dining",
    href: "/private-dining",
    children: [
      { label: "Private Dining", href: "/private-dining", description: "Intimate rooms for gatherings" },
      { label: "Events & Celebrations", href: "/events", description: "Birthdays, anniversaries & more" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS = {
  explore: [
    { label: "Home", href: "/" },
    { label: "Our Story", href: "/about" },
    { label: "Our Chefs", href: "/chefs" },
    { label: "Gallery", href: "/gallery" },
    { label: "Customer Reviews", href: "/reviews" },
    { label: "FAQ", href: "/faq" },
  ],
  dine: [
    { label: "Digital Menu", href: "/menu" },
    { label: "Reservations", href: "/reservations" },
    { label: "Private Dining", href: "/private-dining" },
    { label: "Events & Celebrations", href: "/events" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};
