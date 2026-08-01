export const SITE = {
  name: "Nirmalyam Insurance",
  tagline: "Your Trusted Insurance & Financial Advisory Partner",
  location: "Alathur, Palakkad, Kerala, India",
  addressLines: ["Nirmalyam Insurance", "Alathur, Palakkad", "Kerala, India"],
  phone: "+91 62381 55582",
  phoneRaw: "916238155582",
  email: "info@nirmalyaminsurance.com",
  hours: "Mon – Sat: 9:00 AM – 6:30 PM",
  mapEmbed:
    "https://www.google.com/maps?q=Alathur,+Palakkad,+Kerala,+India&output=embed",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },
} as const;

export const STATS = [
  { label: "Happy Clients", value: 5000, suffix: "+" },
  { label: "Claims Assisted", value: 1000, suffix: "+" },
  { label: "Insurance Partners", value: 20, suffix: "+" },
  { label: "Years of Trust", value: 10, suffix: "+" },
  { label: "Customer Satisfaction", value: 98, suffix: "%" },
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/calculators", label: "Calculators" },
  { href: "/claims", label: "Claims" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;
