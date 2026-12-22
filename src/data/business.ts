// Keep confirmed details and English copy together for future translation.
export const business = {
  name: "Mahima Tent House",
  owner: "Raj Kumar Shrestha",
  location: "Kathmandu, Nepal",
  phone: "+977 9841254558",
  telephone: "tel:+9779841254558",
  whatsapp: "https://wa.me/9779841254558",
  experience: "More than three decades",
  headline: "Complete Tent and Event Setup Services in Kathmandu",
  description:
    "Tents, stages, seating, decorations and catering equipment for your next gathering. Built and personally led by Raj Kumar Shrestha, with more than three decades of hands-on experience.",
};
// Opens WhatsApp with a greeting already typed, so nobody faces an empty chat.
export const whatsappLink = (greeting: string) =>
  `${business.whatsapp}?text=${encodeURIComponent(greeting)}`;
export const navigation = ["Home", "Services", "Gallery", "About", "Contact"];
export const services = [
  {
    name: "Tent Setup",
    icon: "tent",
    description:
      "Covered spaces for celebrations, ceremonies and gatherings of different sizes.",
  },
  {
    name: "Chairs",
    icon: "chair",
    description:
      "Practical seating with chair covers and coordinated finishing touches.",
  },
  {
    name: "Tables",
    icon: "table",
    description: "Dining and serving tables, dressed to suit the occasion.",
  },
  {
    name: "Stage Setup",
    icon: "stage",
    description:
      "A dedicated setting for your ceremony, speakers or special moments.",
  },
  {
    name: "Event Decoration",
    icon: "flower",
    description:
      "Thoughtfully arranged fabrics and decorative details to bring the space together.",
  },
  {
    name: "Catering Equipment",
    icon: "catering",
    description:
      "Serving equipment and buffet essentials for an organised event.",
  },
];
export const copy = {
  services: {
    eyebrow: "Everything in place",
    title: "A setting for every occasion.",
    description:
      "From a few essentials to a complete setup, tell us what you have in mind. We’ll help you plan the arrangements.",
  },
  gallery: {
    eyebrow: "Our work",
    title: "Real spaces. Ready to celebrate.",
    description:
      "A look at the tents, stages and seating arrangements we bring together.",
  },
  about: {
    eyebrow: "Built through experience, led with care",
    title: "Experience You Can Trust",
    description:
      "Mahima Tent House is led by Raj Kumar Shrestha, who brings more than three decades of hands-on experience in tent installation and event setup.",
    second:
      "Raj Kumar built Mahima Tent House through years of dedicated work and continues to lead it personally. His practical knowledge and attention guide every arrangement—from the first conversation to the finishing details.",
  },
  contact: {
    eyebrow: "Let’s plan your gathering",
    title: "Tell us about your event.",
    description:
      "Have a date in mind, or just getting started? Call us or send a few details on WhatsApp to discuss what you need.",
  },
};
