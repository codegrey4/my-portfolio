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
};

// To add a website: copy an entry, change the fields, add its screenshot to public/work/.
export const work: WorkItem[] = [
  {
    id: "brewaura",
    name: "Brew Aura",
    type: "Sample",
    category: "Café · Dubai",
    description:
      "A one-page site for a fictional specialty coffee shop: menu, gallery and story sections with a warm, unhurried feel.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://brewaura-cafe.vercel.app",
    github: "https://github.com/codegrey4/brew-aura",
    image: "/work/brewaura.webp",
  },
  {
    id: "avera",
    name: "AVÈRA",
    type: "Sample",
    category: "Salon · Dubai",
    description:
      "A concept site for a fictional ladies' salon: services menu with filters, offers, gallery, reviews carousel, a map of three locations, and an English / Arabic toggle.",
    tech: ["HTML", "CSS", "JavaScript", "Leaflet"],
    live: "https://avera-ladies-salon.vercel.app",
    github: "https://github.com/codegrey4/avera-salon",
    image: "/work/avera.webp",
  },
];

// WhatsApp contact for the "Get in touch" button. Number: country code + number, digits only (no + or spaces).
export const WHATSAPP_NUMBER = "971504753239";
export const WHATSAPP_MESSAGE = "Hey! I saw your website portfolio and I'd like a website for my business.";
export const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
