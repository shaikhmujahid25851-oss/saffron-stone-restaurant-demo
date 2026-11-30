export type GalleryCategory = "Food" | "Restaurant Interior" | "Dining Experience" | "Chefs" | "Events";

export const GALLERY_CATEGORIES: ("All" | GalleryCategory)[] = [
  "All",
  "Food",
  "Restaurant Interior",
  "Dining Experience",
  "Chefs",
  "Events",
];

export type GalleryImage = {
  src: string;
  alt: string;
  category: GalleryCategory;
  caption: string;
  /** Tailwind aspect hint to give the grid rhythm */
  tall?: boolean;
};

export const GALLERY: GalleryImage[] = [
  { src: "/images/interior/candlelit.jpg", alt: "Candlelit fine dining table setting at night", category: "Restaurant Interior", caption: "Candlelit evenings", tall: true },
  { src: "/images/food/butter-chicken.jpg", alt: "Butter chicken curry with cream and mint", category: "Food", caption: "Saffron Butter Chicken" },
  { src: "/images/chefs/kitchen-1.jpg", alt: "Chef cooking with steel pots in a modern kitchen", category: "Chefs", caption: "On the pass" },
  { src: "/images/interior/table-warm.jpg", alt: "Elegant table setting under warm restaurant lighting", category: "Restaurant Interior", caption: "A table set with care" },
  { src: "/images/food/paneer-tikka.jpg", alt: "Paneer tikka on a black platter", category: "Food", caption: "Smoked Paneer Tikka", tall: true },
  { src: "/images/dining/wine-pour.jpg", alt: "Waiter pouring wine for guests at an elegant meal", category: "Dining Experience", caption: "Thoughtful hospitality" },
  { src: "/images/events/dessert-candle.jpg", alt: "Celebration desserts with a sparkling candle", category: "Events", caption: "Celebration desserts" },
  { src: "/images/food/biryani.jpg", alt: "Chicken biryani plated with herbs", category: "Food", caption: "Dum-Style Chicken Biryani" },
  { src: "/images/interior/modern.jpg", alt: "Modern restaurant interior with muted lighting", category: "Restaurant Interior", caption: "The main dining room", tall: true },
  { src: "/images/chefs/kitchen-3.jpg", alt: "Chef preparing food at a professional kitchen counter", category: "Chefs", caption: "Preparation, up close" },
  { src: "/images/food/gulab-jamun.jpg", alt: "Gulab jamun in a white bowl", category: "Food", caption: "Warm Gulab Jamun" },
  { src: "/images/dining/serving.jpg", alt: "Waiter presenting a gourmet dish", category: "Dining Experience", caption: "Dishes presented at the table" },
  { src: "/images/events/couple-toast.jpg", alt: "Couple toasting at a romantic dinner celebration", category: "Events", caption: "Anniversary evenings", tall: true },
  { src: "/images/interior/lounge.jpg", alt: "Elegant restaurant seating with wooden furniture and foliage", category: "Restaurant Interior", caption: "Warm wood and soft light" },
  { src: "/images/food/dal-makhani.jpg", alt: "Dal makhani with butter and naan", category: "Food", caption: "Black Dal Makhani" },
  { src: "/images/dining/couple.jpg", alt: "Couple sharing dinner in a bright restaurant", category: "Dining Experience", caption: "Dinner for two" },
  { src: "/images/chefs/kitchen-4.jpg", alt: "Chef organising ingredients at the kitchen counter", category: "Chefs", caption: "Mise en place" },
  { src: "/images/events/birthday-party.jpg", alt: "Birthday celebration with sparklers in a restaurant", category: "Events", caption: "Birthday gatherings" },
  { src: "/images/food/mango-lassi.jpg", alt: "Two glasses of mango lassi", category: "Food", caption: "Alphonso Mango Lassi" },
  { src: "/images/private/long-table.jpg", alt: "Long dining table laid for a private gathering", category: "Dining Experience", caption: "Long-table gatherings" },
  { src: "/images/interior/table-cosy.jpg", alt: "Cosy restaurant table with warm lighting", category: "Restaurant Interior", caption: "A quiet corner" },
  { src: "/images/chefs/kitchen-2.jpg", alt: "Two chefs preparing dishes in an open kitchen", category: "Chefs", caption: "The team at work", tall: true },
  { src: "/images/food/rogan-josh.jpg", alt: "Rogan josh in a metal bowl with spices", category: "Food", caption: "Kashmiri-Style Rogan Josh" },
  { src: "/images/private/candlelit.jpg", alt: "Candlelit dinner table with flowers", category: "Events", caption: "Intimate private evenings" },
  { src: "/images/food/thali.jpg", alt: "Vegetarian Indian thali", category: "Food", caption: "The Saffron & Stone Thali" },
];
