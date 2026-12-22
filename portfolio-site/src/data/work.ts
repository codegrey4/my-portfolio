/** Colours taken from the sample site's own brand, so each card previews its website. */
export type CardTheme = {
  bg: string;
  line: string;
  text: string;
  soft: string;
  tag: string;
  accent: string;
  accentText: string;
};

export type WorkItem = {
  id: string;
  name: string;
  /** "Sample" = concept site for a fictional business, "Client" = real client work. */
  type: "Sample" | "Client";
  category: string;
  description: string;
  tech: string[];
  live?: string;
  github?: string;
  /** Screenshot, e.g. "/work/brewaura.jpg" (put the file in public/work/). Placeholder shown until set. */
  image?: string;
  theme: CardTheme;
};

// To add a website: copy an entry, change the fields, add its screenshot to public/work/.
export const work: WorkItem[] = [
  {
    id: "brewaura",
    name: "Brew Aura",
    type: "Sample",
    category: "Café · Dubai",
    description:
      "Café website",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://brewaura-cafe.vercel.app",
    github: "https://github.com/codegrey4/brew-aura",
    image: "/work/brewaura-card.webp",
    theme: { bg: "#F5F0E8", line: "#E3D3B5", text: "#4A2F1C", soft: "#7A5C45", tag: "#E8DAC0", accent: "#8A5A36", accentText: "#FBF4E8" },
  },
  {
    id: "avera",
    name: "AVÈRA",
    type: "Sample",
    category: "Salon · Dubai",
    description:
      "Ladies' salon website",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://avera-ladies-salon.vercel.app",
    github: "https://github.com/codegrey4/avera-salon",
    image: "/work/avera-card.webp",
    theme: { bg: "#F5F0E8", line: "#DDE5D8", text: "#26302B", soft: "#5E6B62", tag: "#E3EADF", accent: "#4F6B5A", accentText: "#FCFBF7" },
  },
  {
    id: "twindragons",
    name: "Twin Dragons",
    type: "Sample",
    category: "Car & bike detailing · Dubai",
    description:
      "Car & bike detailing website",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://twin-dragons-detailing.vercel.app",
    github: "https://github.com/codegrey4/twin-dragons-detailing",
    image: "/work/twindragons-card.webp",
    theme: { bg: "#F5F0E8", line: "#E4D9CC", text: "#16171A", soft: "#5F5F66", tag: "#EBDDD3", accent: "#E3202B", accentText: "#FFFFFF" },
  },
];

// WhatsApp contact for the "Get in touch" button. Number: country code + number, digits only (no + or spaces).
export const WHATSAPP_NUMBER = "971504753239";
export const WHATSAPP_MESSAGE = "Hey! I saw your website portfolio and I'd like a website for my business.";
export const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
