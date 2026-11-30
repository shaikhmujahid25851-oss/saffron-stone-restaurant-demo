export type Chef = {
  slug: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  bio: string;
  focus: string;
};

/** All chef profiles are fictional demo content. */
export const CHEFS: Chef[] = [
  {
    slug: "arjun-malhotra",
    name: "Chef Arjun Rao",
    role: "Executive Chef (Demo Profile)",
    image: "/images/chefs/portrait-1.jpg",
    imageAlt: "Illustrative portrait of a chef in a white uniform in a restaurant kitchen",
    bio: "A fictional character created for this demo. Chef Arjun leads the imagined kitchen with a belief that Indian cooking is best when it is confident, balanced and generous.",
    focus: "Menu direction & tandoor",
  },
  {
    slug: "meera-iyer",
    name: "Chef Meera Nair",
    role: "Head of Pastry & Desserts (Demo Profile)",
    image: "/images/chefs/portrait-3.jpg",
    imageAlt: "Illustrative black and white portrait of a smiling chef holding whisks",
    bio: "A fictional demo profile. Chef Meera shapes a dessert menu that pairs familiar mithai with careful, contemporary presentation.",
    focus: "Desserts & sweet courses",
  },
  {
    slug: "kabir-sethi",
    name: "Chef Kabir Sethi",
    role: "Senior Sous Chef (Demo Profile)",
    image: "/images/chefs/portrait-2.jpg",
    imageAlt: "Illustrative portrait of a senior chef with a beard holding a cooking pot",
    bio: "A fictional demo profile. Chef Kabir is the steady hand of the imagined kitchen, known for rich slow-cooked gravies and patient biryani.",
    focus: "Slow-cooked curries & biryani",
  },
  {
    slug: "naina-kapoor",
    name: "Chef Rohan Bedi",
    role: "Chef de Partie, Grill (Demo Profile)",
    image: "/images/chefs/portrait-4.jpg",
    imageAlt: "Illustrative portrait of a smiling chef in apron and hat holding a pan",
    bio: "A fictional demo profile. Chef Rohan looks after the grill station, from smoky kebabs to chargrilled vegetables.",
    focus: "Grill & kebabs",
  },
];

export type Review = {
  name: string;
  context: string;
  rating: number;
  quote: string;
};

/** Fictional sample testimonials — must always be labelled as demo content. */
export const REVIEWS: Review[] = [
  {
    name: "Sample Guest A",
    context: "Anniversary dinner",
    rating: 5,
    quote: "The butter chicken was silky and the service felt unhurried. We lingered over dessert far longer than planned.",
  },
  {
    name: "Sample Guest B",
    context: "Family lunch",
    rating: 5,
    quote: "Everyone at our table of six found something they loved, from the paneer tikka to the biryani. The children asked for more naan.",
  },
  {
    name: "Sample Guest C",
    context: "Business dinner",
    rating: 4,
    quote: "A calm, elegant room that made conversation easy. The thali was beautifully composed and the team was attentive.",
  },
  {
    name: "Sample Guest D",
    context: "Date night",
    rating: 5,
    quote: "Warm lighting, lovely plating and a gulab jamun I'm still thinking about. A genuinely memorable evening.",
  },
  {
    name: "Sample Guest E",
    context: "Birthday celebration",
    rating: 5,
    quote: "The team helped us plan a small birthday dinner and made the whole evening feel special without any fuss.",
  },
  {
    name: "Sample Guest F",
    context: "Weekend dinner",
    rating: 4,
    quote: "Bold flavours, generous portions and a dining room that feels like an occasion. We'll be back for the rogan josh.",
  },
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "Is SAFFRON & STONE a real restaurant?",
    a: "No. SAFFRON & STONE is a fictional restaurant brand created by NEXORA as a portfolio demonstration. Menu items, prices, chefs and reviews are all illustrative.",
  },
  {
    q: "Can I make a real reservation on this website?",
    a: "No. The reservation form is for demonstration purposes only. Submitting it does not contact any restaurant or book any table. Nothing you type is stored or sent.",
  },
  {
    q: "Are the menu prices real?",
    a: "All prices shown in Indian Rupees (INR) are illustrative sample prices that demonstrate how a real menu could be presented.",
  },
  {
    q: "Can I call the phone number shown on the website?",
    a: "Yes. The number +91 82874 42290 is a live, clickable number used for this demo. On a mobile device, tap it to start a call.",
  },
  {
    q: "Do you cater for vegetarian guests?",
    a: "The demo menu has a dedicated Vegetarian filter, and every dish is marked with a vegetarian or non-vegetarian indicator. Allergen and dietary information would be confirmed by a real restaurant.",
  },
  {
    q: "Can I host a private event or celebration?",
    a: "The Private Dining and Events pages show how a restaurant could present these services. Room capacities, packages and availability are placeholders until supplied by a real restaurant.",
  },
  {
    q: "What are the opening hours and address?",
    a: "These have not been supplied, so they appear as clearly labelled placeholders. We have deliberately not invented an address, email or opening hours.",
  },
  {
    q: "Do you store the information I enter in forms?",
    a: "No. The demo forms only validate input in your browser and then show a demo confirmation. No data is collected, stored or transmitted.",
  },
];

export const EXPERIENCE = [
  {
    title: "Carefully Curated Flavours",
    text: "A menu composed with balance in mind — rich gravies beside bright chutneys, smoke beside cool yoghurt.",
    icon: "flavours",
  },
  {
    title: "Elegant Dining Atmosphere",
    text: "Warm light, natural textures and quiet corners, designed for conversation and lingering.",
    icon: "atmosphere",
  },
  {
    title: "Thoughtful Hospitality",
    text: "Attentive, unhurried service that anticipates what the table needs — without ever hovering.",
    icon: "hospitality",
  },
  {
    title: "Freshly Prepared Dishes",
    text: "Every plate is prepared to order in the kitchen and presented with care before it reaches you.",
    icon: "fresh",
  },
] as const;
