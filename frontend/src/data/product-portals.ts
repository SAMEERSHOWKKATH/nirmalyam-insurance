import { SERVICES } from "@/data/services";

export type ServicePortal = {
  slug: string;
  label: string;
  icon: string;
  color: string;
  badge?: string;
};

/** Only real Nirmalyam services — shown as circular portals on the campaign hero */
export const SERVICE_PORTALS: ServicePortal[] = [
  {
    slug: "health-insurance",
    label: "Health",
    icon: "HeartPulse",
    color: "#1aad8a",
    badge: "Popular",
  },
  {
    slug: "life-insurance",
    label: "Life",
    icon: "Shield",
    color: "#1f3d7a",
  },
  {
    slug: "vehicle-insurance",
    label: "Vehicle",
    icon: "Car",
    color: "#6b5b95",
  },
  {
    slug: "passport-services",
    label: "Passport",
    icon: "BookOpen",
    color: "#0d9488",
  },
  {
    slug: "pan-card-services",
    label: "PAN Card",
    icon: "CreditCard",
    color: "#f07a3a",
  },
  {
    slug: "loan-advisory",
    label: "Loans",
    icon: "Landmark",
    color: "#2b7de9",
  },
  {
    slug: "other-financial-services",
    label: "Other",
    icon: "Briefcase",
    color: "#e8a317",
  },
];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

export const ALSO_SEE = [
  { label: "Claims Help", href: "/claims", color: "#14b8a6" },
  { label: "Free Calculators", href: "/calculators", color: "#f59e0b" },
  { label: "Contact Us", href: "/contact", color: "#0d9488" },
] as const;
