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
      "Café website",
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
      "Ladies' salon website",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://avera-ladies-salon.vercel.app",
    github: "https://github.com/codegrey4/avera-salon",
    image: "/work/avera.webp",
  },
];

// WhatsApp contact for the "Get in touch" button. Number: country code + number, digits only (no + or spaces).
export const WHATSAPP_NUMBER = "971504753239";
export const WHATSAPP_MESSAGE = "Hey! I saw your website portfolio and I'd like a website for my business.";
export const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
