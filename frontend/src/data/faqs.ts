export type FaqItem = {
  id: string;
  category: "Insurance" | "Claims" | "Passport" | "PAN" | "Loans" | "Documentation";
  question: string;
  answer: string;
};

export const FAQS: FaqItem[] = [
  {
    id: "ins-1",
    category: "Insurance",
    question: "What types of insurance does Nirmalyam Insurance advise on?",
    answer:
      "We advise on health, life, vehicle, travel, home, personal accident, commercial, and property insurance, along with related financial services.",
  },
  {
    id: "ins-2",
    category: "Insurance",
    question: "Do you sell policies from multiple insurers?",
    answer:
      "Yes. We help you compare options across trusted insurance partners and choose coverage suited to your needs. We display partner brands for advisory purposes only.",
  },
  {
    id: "cl-1",
    category: "Claims",
    question: "How do I start a claim with your assistance?",
    answer:
      "Contact us for a consultation. We help collect documents, guide submission to the insurer, and support you through settlement follow-up.",
  },
  {
    id: "cl-2",
    category: "Claims",
    question: "How long does claim assistance take?",
    answer:
      "Timelines depend on the insurer and claim type. We track progress and keep you informed at each stage.",
  },
  {
    id: "pp-1",
    category: "Passport",
    question: "Can you help with new passport and renewal?",
    answer:
      "Yes. We assist with new applications, renewals, Tatkal guidance, appointment booking, document verification, and status tracking.",
  },
  {
    id: "pan-1",
    category: "PAN",
    question: "What PAN services do you offer?",
    answer:
      "New PAN, corrections, duplicate PAN, PAN–Aadhaar linking guidance, and application status assistance.",
  },
  {
    id: "loan-1",
    category: "Loans",
    question: "Do you provide loans directly?",
    answer:
      "We provide loan advisory and eligibility guidance for personal, home, business, education, vehicle, and gold loans, including EMI planning.",
  },
  {
    id: "doc-1",
    category: "Documentation",
    question: "What documents should I bring for a consultation?",
    answer:
      "Bring ID proof, address proof, existing policy papers (if any), and details of your coverage goals. We’ll confirm the exact checklist for your request.",
  },
];
