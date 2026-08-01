export type ServiceItem = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  category: "health" | "vehicle" | "life" | "passport" | "pan" | "loan" | "other";
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "health-insurance",
    title: "Health Insurance",
    description:
      "Comprehensive health cover for individuals, families, and senior citizens with cashless hospital networks.",
    icon: "HeartPulse",
    category: "health",
    features: [
      "Individual Plans",
      "Family Floater",
      "Senior Citizen Plans",
      "Critical Illness Cover",
      "Cashless Hospital Network",
      "Health Claim Support",
    ],
  },
  {
    slug: "vehicle-insurance",
    title: "Vehicle Insurance",
    description:
      "Car, bike, and commercial vehicle protection with renewals and claim assistance.",
    icon: "Car",
    category: "vehicle",
    features: [
      "Car Insurance",
      "Bike Insurance",
      "Commercial Vehicle Insurance",
      "Third Party Insurance",
      "Comprehensive Insurance",
      "Policy Renewal",
      "Claim Assistance",
    ],
  },
  {
    slug: "life-insurance",
    title: "Life Insurance",
    description:
      "Term, savings, child, retirement, and investment plans tailored to your goals.",
    icon: "Shield",
    category: "life",
    features: [
      "Term Insurance",
      "Savings Plans",
      "Child Plans",
      "Retirement Plans",
      "Investment Plans",
      "ULIP",
    ],
  },
  {
    slug: "passport-services",
    title: "Passport Services",
    description:
      "End-to-end passport assistance including renewal, Tatkal guidance, and tracking.",
    icon: "BookOpen",
    category: "passport",
    features: [
      "New Passport Assistance",
      "Passport Renewal",
      "Tatkal Guidance",
      "Appointment Booking Assistance",
      "Document Verification",
      "Status Tracking Guidance",
    ],
  },
  {
    slug: "pan-card-services",
    title: "PAN Card Services",
    description:
      "New PAN, corrections, duplicate requests, and PAN–Aadhaar linking guidance.",
    icon: "CreditCard",
    category: "pan",
    features: [
      "New PAN",
      "PAN Correction",
      "Duplicate PAN",
      "PAN-Aadhaar Linking Guidance",
      "Status Assistance",
    ],
  },
  {
    slug: "loan-advisory",
    title: "Loan Advisory",
    description:
      "Personal, home, business, education, vehicle, and gold loan eligibility guidance.",
    icon: "Landmark",
    category: "loan",
    features: [
      "Personal Loan",
      "Home Loan",
      "Business Loan",
      "Education Loan",
      "Vehicle Loan",
      "Gold Loan",
      "Loan Eligibility Guidance",
      "EMI Planning",
    ],
  },
  {
    slug: "other-financial-services",
    title: "Other Financial Services",
    description:
      "Travel, home, accident, commercial, and property insurance with documentation support.",
    icon: "Briefcase",
    category: "other",
    features: [
      "Travel Insurance",
      "Home Insurance",
      "Personal Accident Insurance",
      "Commercial Insurance",
      "Business Insurance",
      "Property Insurance",
      "Document Assistance",
      "Financial Consultation",
    ],
  },
];

export const WHY_CHOOSE = [
  {
    title: "Expert Financial Advisors",
    description: "Guidance from experienced professionals who understand Kerala’s insurance landscape.",
    icon: "Award",
  },
  {
    title: "Personalized Insurance Solutions",
    description: "Plans matched to your family, profession, and long-term financial goals.",
    icon: "Target",
  },
  {
    title: "Quick Claim Assistance",
    description: "Structured claim support from documentation to settlement follow-up.",
    icon: "Zap",
  },
  {
    title: "Affordable Premiums",
    description: "Compare options across partners to find value-driven coverage.",
    icon: "Wallet",
  },
  {
    title: "Trusted Insurance Partners",
    description: "Access leading life, health, and general insurance brands.",
    icon: "Handshake",
  },
  {
    title: "Transparent Guidance",
    description: "Clear explanations of benefits, exclusions, and documentation needs.",
    icon: "Eye",
  },
  {
    title: "Dedicated Customer Support",
    description: "Responsive assistance via phone, WhatsApp, and in-person consultation.",
    icon: "Headphones",
  },
  {
    title: "End-to-End Documentation Assistance",
    description: "Help with forms, KYC, renewals, passport, PAN, and loan paperwork.",
    icon: "Files",
  },
] as const;
