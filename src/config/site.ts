export const SITE_CONFIG = {
  name: "STRIV AUTOMATION",
  shortName: "STRIV",
  tagline: "B2B Automation & Access Products — Built for a Smarter Tomorrow",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.strivautomation.com",
  phone: "+919633343488",
  phoneDisplay: "+91 96333 43488",
  phoneRaw: "9633343488",
  whatsappNumber: "919633343488",
  email: "infostrivautomation@gmail.com",
  location: "Kakkur, Calicut, Kerala, India",
  locationShort: "Kakkur, Calicut",
  mapsQuery: "Kakkur, Calicut, Kerala, India",
  defaultSeoTitle:
    "STRIV AUTOMATION | B2B Automation & Access Products in Calicut, Kerala",
  defaultSeoDescription:
    "STRIV AUTOMATION supplies commercial and architectural B2B automation & access products — Gate Automation, Shutter Motors, Curtain Motors, Digital Door Locks, and Zipscreen Automation from Kakkur, Calicut.",
  navLinks: [
    { label: "About", href: "/about" },
    { label: "Solutions", href: "/solutions" },
    { label: "Products", href: "/products" },
    { label: "Industries", href: "/industries" },
    { label: "Projects", href: "/projects" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hello STRIV Automation, I would like to discuss a B2B automation & access product requirement.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
