export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "health-insurance-tips-for-families",
    title: "Health Insurance Tips for Families in Kerala",
    excerpt:
      "How to choose sum insured, understand waiting periods, and pick a family floater that fits your needs.",
    category: "Insurance Tips",
    date: "2026-06-12",
    readTime: "5 min",
  },
  {
    slug: "financial-planning-basics",
    title: "Financial Planning Basics for Young Professionals",
    excerpt:
      "A practical starter framework for emergency funds, protection, and long-term savings.",
    category: "Financial Planning",
    date: "2026-05-28",
    readTime: "6 min",
  },
  {
    slug: "tax-saving-with-insurance",
    title: "Tax Saving with Insurance: What to Know",
    excerpt:
      "An overview of common tax-saving angles related to life and health insurance products.",
    category: "Tax Saving",
    date: "2026-05-10",
    readTime: "4 min",
  },
  {
    slug: "health-benefits-of-preventive-cover",
    title: "Why Preventive Health Benefits Matter",
    excerpt:
      "How wellness benefits and cashless networks can reduce out-of-pocket medical costs.",
    category: "Health Benefits",
    date: "2026-04-22",
    readTime: "5 min",
  },
  {
    slug: "vehicle-insurance-guide",
    title: "Vehicle Insurance Guide: Third Party vs Comprehensive",
    excerpt:
      "Understand the difference, renewals, add-ons, and when comprehensive cover makes sense.",
    category: "Vehicle Insurance Guide",
    date: "2026-04-05",
    readTime: "7 min",
  },
  {
    slug: "passport-updates-checklist",
    title: "Passport Updates: Documents Checklist",
    excerpt:
      "A clear checklist for renewals, Tatkal requests, and appointment preparation.",
    category: "Passport Updates",
    date: "2026-03-18",
    readTime: "4 min",
  },
  {
    slug: "loan-advice-emi-planning",
    title: "Loan Advice: Smart EMI Planning",
    excerpt:
      "How to estimate affordability before applying for personal, home, or education loans.",
    category: "Loan Advice",
    date: "2026-03-02",
    readTime: "5 min",
  },
];
