import buffet from "../../assets/images/gallery/1789373886851.jpg";
import stage from "../../assets/images/gallery/1789373886894.jpg";
import heritage from "../../assets/images/gallery/1789373886903.jpg";
import tents from "../../assets/images/gallery/1789373886907.jpg";
import banquet from "../../assets/images/gallery/1789373886911.jpg";
import courtyard from "../../assets/images/gallery/1789373886918.jpg";
import hero from "../../assets/images/gallery/1789373886922.jpg";
import canopy from "../../assets/images/gallery/1789373886966.jpg";
import marquee from "../../assets/images/gallery/1789373886969.jpg";
import blueStage from "../../assets/images/gallery/1789373886985.jpg";
import outdoor from "../../assets/images/gallery/1789373886996.jpg";
import founder from "../../assets/images/about/founder.png";
import reception from "../../assets/images/occasions/reception-gold-chairs.jpg";
import garden from "../../assets/images/occasions/garden-party.jpg";
import sportsGround from "../../assets/images/occasions/sports-ground-tent.jpg";
// Same order as the occasions in i18n.ts.
export const occasionPhotos = [
  { image: reception, position: "35% 50%" },
  { image: heritage, position: "45% 50%" },
  { image: garden, position: "50% 60%" },
  { image: sportsGround, position: "72% 50%" },
];
export { hero, founder, banquet, marquee };
export const photos = [
  {
    image: buffet,
    title: "Ready to welcome",
    category: "Catering setup",
    alt: "Buffet tables with white skirts, red trim and serving dishes beneath a decorated tent",
  },
  {
    image: stage,
    title: "The occasion takes centre stage",
    category: "Stage & decoration",
    alt: "Red and white draped outdoor stage with steps and a gold centrepiece",
  },
  {
    image: courtyard,
    title: "Gathering in the courtyard",
    category: "Tables & seating",
    alt: "Round red-topped tables and white covered chairs in a courtyard tent",
  },
  {
    image: tents,
    title: "An open-air setting",
    category: "Tent setup",
    alt: "White peaked tents arranged beside an outdoor swimming pool",
  },
  {
    image: blueStage,
    title: "A touch of colour",
    category: "Stage & decoration",
    alt: "Blue stage and draped backdrop framed with red and white fabric",
  },
  {
    image: outdoor,
    title: "Space to come together",
    category: "Complete setup",
    alt: "Outdoor event space arranged with red and white tables, chairs and canopies",
  },
];
// Additional originals are retained for future gallery updates.
export const additionalPhotos = [canopy];
