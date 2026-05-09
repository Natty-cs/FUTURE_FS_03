export const site = {
  name: "Kibco Coffee",
  description:
    "Kibco Coffee is an Ethiopian coffee house in Axum serving traditional buna ceremony, single-origin regional brews, and fresh bakery in a calm, welcoming space.",
  url: "https://kibco.coffee",
  phoneDisplay: "+251 34 775 7530",
  phoneHref: "tel:+251 34 775 7530",
  whatsappHref: "https://wa.me/251347757530",
  email: "kibcocoffee@gmail.com",
  address: "Kibco Coffee,Near St. Mary's Hospital Axum, Tigray Ethiopia",
  hours: [
    "Mon-Fri: 7:30 AM - 4:30 PM",
    "Sat-Sun: 9:00 AM - 4:30 PM"
  ],
  // TODO: replace with real URLs once accounts are created
  instagramHref: "https://instagram.com/kibcocoffee",
  facebookHref: "https://facebook.com/kibcocoffee",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export const menuSections = [
  {
    title: "Ethiopian Coffee Ceremony (Buna)",
    items: [
      ["Buna ceremony (3 rounds: Abol / Tona / Baraka)", "100 ETB"],
      ["Buna be Hatar", "30 ETB"],
      ["Spris - Traditional spiced Ethiopian coffee", "35 ETB"],
      ["Buna be Tenadam - Coffee with rue herb", "30 ETB"]
    ]
  },
  {
    title: "Espresso Bar",
    items: [
      ["Macchiato", "30 ETB"],
      ["Espresso", "25 ETB"],
      ["Cortado", "35 ETB"],
      ["Flat white", "45 ETB"],
      ["Cappuccino", "40 ETB"],
      ["Latte", "45 ETB"]
    ]
  },
  {
    title: "Brew Bar - Single Origin",
    items: [
      ["Yirgacheffe - V60", "60 ETB"],
      ["Sidamo - Chemex", "60 ETB"],
      ["Harrar - Pour-over", "55 ETB"],
      ["Limu - Cold brew", "65 ETB"],
      ["Jimma - Pour-over",	"55 ETB"]
    ]
  },
  {
    title: "Bakery",
    items: [
      ["Difo dabo", "40 ETB"],
      ["Ambasha", "35 ETB"],
      ["Dabo kolo", "20 ETB"],
      ["Butter croissant", "40 ETB"]
    ]
  }
];

export const galleryImages = [
  { src: "/images/yosef-futsum-6LLEcQ4C3aY-unsplash.jpg", alt: "A person in traditional Ethiopian attire pouring coffee from a black clay jebena pot during a buna ceremony in Axum", caption: "Morning light, incense, and unhurried cups in Axum." },
  { src: "/images/amanuel-kebede-v-NdnkoKEQs-unsplash.jpg", alt: "Close-up of a barista at Kibco Coffee pouring Ethiopian single-origin espresso into a small ceramic cup", caption: "Modern espresso rooted in Ethiopian coffee heritage." },
  { src: "/images/zeynep-s-sJGiivhaYd0-unsplash.jpg", alt: "A well-organised coffee brew station with V60 dripper, Chemex, and brewing tools for single-origin Ethiopian coffee", caption: "From Yirgacheffe to Harrar, each origin has a story." },
  { src: "/images/portafilter-trio.png", alt: "Three espresso portafilters side by side, each filled with freshly ground Ethiopian coffee ready for pulling a shot", caption: "Roast, grind, pour - craft inspired by birthplace traditions." },
  { src: "/images/charlesdeluvio-PvAAYZx-yf8-unsplash.jpg", alt: "Kibco Coffee team members smiling and preparing coffee orders behind the espresso bar in Axum", caption: "Our team serves every guest with warmth and respect." },
  { src: "/images/anup-ghag-Pnwc4DPZiUk-unsplash.jpg", alt: "Two guests sitting across a wooden table at Kibco Coffee, sharing a conversation over cups of Ethiopian coffee", caption: "Coffee, conversation, and community around one table." },
  { src: "/images/black-coffee.png", alt: "A small cup of black Ethiopian filter coffee placed beside a handful of freshly roasted coffee beans on a dark surface", caption: "Clean, bold cups that highlight Ethiopian terroir." },
  { src: "/images/cappuccino-white.png", alt: "A perfectly made cappuccino in a white ceramic cup on a matching saucer, with smooth milk foam on top", caption: "Classic milk coffees, balanced with regional beans." },
  { src: "/images/myriams-fotos-coffee-cup-2317201.jpg", alt: "A steaming cup of Ethiopian coffee surrounded by roasted coffee beans, representing Kibco Coffee's farm-to-cup philosophy", caption: "From bean to cup, we honor where coffee began." }
];
