// Single source of truth for company details used across the site.

export const site = {
  name: "Khawman",
  division: "Khawman Technologies",
  tagline: "Software engineering for clients worldwide",
  // Set VITE_SITE_URL (e.g. https://example.com) at build time to emit
  // canonical and Open Graph URLs. Left empty, those tags are omitted.
  url: (import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, ""),
};

export const contact = {
  email: "hello@khawman.almanab.com",
  phone: "+234 901 996 7427",
  whatsapp: "https://wa.me/2349019967427",
};

export const navigation = [
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Blog", to: "/blog" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];
