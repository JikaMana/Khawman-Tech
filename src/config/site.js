// Single source of truth for company details used across the site.

import { defaultSiteUrl } from "./site-url";

export const site = {
  name: "Khawman",
  division: "Khawman Technologies",
  tagline: "Software engineering for clients worldwide",
  // Override VITE_SITE_URL when moving the canonical domain.
  url: (import.meta.env.VITE_SITE_URL || defaultSiteUrl).replace(/\/$/, ""),
};

export const contact = {
  email: "khawman@almanab.com",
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
