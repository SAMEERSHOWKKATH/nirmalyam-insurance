"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Lang = "en" | "ml";

const STORAGE_KEY = "nirmalyam_lang";

const dict = {
  en: {
    tagline: "Compare. Buy. Protect.",
    taglineLocation: "Compare. Buy. Protect. · Alathur, Palakkad",
    tollFree: "Toll Free · Call Now",
    getHelp: "Get Help",
    getFreeHelp: "Get Free Help",
    whatsappUs: "WhatsApp Us",
    searchPlaceholder: "Search pages, services...",
    searchEmpty: "No pages found. Try Contact or Services.",
    menu: "Menu",

    navHome: "Home",
    navServices: "Services",
    navCalculators: "Calculators",
    navClaims: "Claims",
    navBlog: "Blog",
    navFaq: "FAQ",
    navContact: "Contact",
    navAbout: "About Us",

    heroTitleBefore: "Kerala's Trusted",
    heroTitleAfter: "Insurance Partner",
    heroSubtitle:
      "Free guidance for families & businesses — click a service below to see details",
    alsoSee: "Also See:",
    alsoClaims: "Claims Help",
    alsoCalculators: "Free Calculators",
    alsoContact: "Contact Us",
    popular: "Popular",
    whatsIncluded: "What's included",
    enquireNow: "Enquire Now",
    callUs: "Call Us",
    close: "Close",

    svcHealth: "Health",
    svcLife: "Life",
    svcVehicle: "Vehicle",
    svcPassport: "Passport",
    svcPan: "PAN Card",
    svcLoans: "Loans",
    svcOther: "Other",

    svcHealthTitle: "Health Insurance",
    svcLifeTitle: "Life Insurance",
    svcVehicleTitle: "Vehicle Insurance",
    svcPassportTitle: "Passport Services",
    svcPanTitle: "PAN Card Services",
    svcLoansTitle: "Loan Advisory",
    svcOtherTitle: "Other Financial Services",

    svcHealthDesc:
      "Comprehensive health cover for individuals, families, and senior citizens with cashless hospital networks.",
    svcLifeDesc:
      "Term, savings, child, retirement, and investment plans tailored to your goals.",
    svcVehicleDesc:
      "Car, bike, and commercial vehicle protection with renewals and claim assistance.",
    svcPassportDesc:
      "End-to-end passport assistance including renewal, Tatkal guidance, and tracking.",
    svcPanDesc:
      "New PAN, corrections, duplicate requests, and PAN–Aadhaar linking guidance.",
    svcLoansDesc:
      "Personal, home, business, education, vehicle, and gold loan eligibility guidance.",
    svcOtherDesc:
      "Travel, home, accident, commercial, and property insurance with documentation support.",

    whyEyebrow: "Why Choose Us",
    whyTitle: "Why Choose Nirmalyam Insurance",
    whySubtitle:
      "Clear guidance, quick help, and support you can understand — from first consultation to claim settlement.",

    servicesEyebrow: "Our Services",
    servicesTitle: "Insurance & Financial Solutions",
    servicesSubtitle: "Pick a service below — we'll guide you step by step in simple language.",
    viewAllServices: "View All Services",

    partnersEyebrow: "Partners",
    partnersTitle: "Insurance Partners",
    partnersNote:
      "Partner brands shown for advisory comparison only — not ownership or official affiliation.",

    claimsEyebrow: "Claims Assistance",
    claimsTitle: "Simple 4-Step Claim Support",
    claimsSubtitle:
      "Structured assistance designed to reduce stress and improve clarity during claims.",
    startClaim: "Start Claim Assistance",
    step: "Step",

    calcEyebrow: "Insurance Calculator",
    calcTitle: "Estimate Premiums, Cover & EMIs Instantly",
    calcSubtitle:
      "Use our interactive calculators to plan coverage and loan affordability before you consult our advisors.",
    openCalculators: "Open Calculators",

    testimonialsEyebrow: "Testimonials",
    testimonialsTitle: "Trusted by Families & Professionals",

    faqEyebrow: "FAQ",
    faqTitle: "Frequently Asked Questions",
    viewAllFaqs: "View All FAQs",

    blogEyebrow: "Latest Blog",
    blogTitle: "Insights & Guides",
    viewAllPosts: "View All Posts",

    contactEyebrow: "Contact",
    contactTitle: "Visit Us or Get in Touch",
    officeAddress: "Office Address",
    phone: "Phone",
    email: "Email",
    businessHours: "Business Hours",
    sendMessage: "Send a Message",
    sendHint: "Request a consultation, quote, or service assistance.",
    fullName: "Full name",
    phoneNumber: "Phone number",
    emailOptional: "Email (optional)",
    selectService: "Select service interest",
    howCanHelp: "How can we help?",
    submitEnquiry: "Submit Enquiry",
    thankYou: "Thank you. Our team will contact you shortly.",

    footerSpread: "Help us spread the Word",
    footerSpreadSub: "Follow, like, tweet or post. We would love to interact with you.",
    footerAbout:
      "Trusted insurance solutions and financial advisory for individuals, families, students, professionals, and businesses across Kerala.",
    quickLinks: "Quick Links",
    services: "Services",
    contact: "Contact",
    footerLegal:
      "Insurance is the subject matter of solicitation. Partner brands shown for advisory comparison only.",
    allRights: "All rights reserved.",

    langEn: "English",
    langMl: "മലയാളം",
  },
  ml: {
    tagline: "താരതമ്യം ചെയ്യുക. വാങ്ങുക. സംരക്ഷിക്കുക.",
    taglineLocation: "താരതമ്യം ചെയ്യുക. വാങ്ങുക. സംരക്ഷിക്കുക. · ആലത്തൂർ, പാലക്കാട്",
    tollFree: "ടോൾ ഫ്രീ · ഇപ്പോൾ വിളിക്കുക",
    getHelp: "സഹായം നേടുക",
    getFreeHelp: "സൗജന്യ സഹായം നേടുക",
    whatsappUs: "വാട്ട്‌സ്ആപ്പ് ചെയ്യുക",
    searchPlaceholder: "പേജുകൾ, സേവനങ്ങൾ തിരയുക...",
    searchEmpty: "ഒന്നും കണ്ടെത്തിയില്ല. കോൺടാക്റ്റ് അല്ലെങ്കിൽ സേവനങ്ങൾ ശ്രമിക്കുക.",
    menu: "മെനു",

    navHome: "ഹോം",
    navServices: "സേവനങ്ങൾ",
    navCalculators: "കാൽക്കുലേറ്ററുകൾ",
    navClaims: "ക്ലെയിമുകൾ",
    navBlog: "ബ്ലോഗ്",
    navFaq: "പതിവ് ചോദ്യങ്ങൾ",
    navContact: "ബന്ധപ്പെടുക",
    navAbout: "ഞങ്ങളെക്കുറിച്ച്",

    heroTitleBefore: "കേരളത്തിന്റെ വിശ്വസ്ത",
    heroTitleAfter: "ഇൻഷുറൻസ് പങ്കാളി",
    heroSubtitle:
      "കുടുംബങ്ങൾക്കും ബിസിനസുകൾക്കും സൗജന്യ മാർഗനിർദേശം — വിശദാംശങ്ങൾക്ക് താഴെയുള്ള സേവനം ക്ലിക്ക് ചെയ്യുക",
    alsoSee: "കൂടാതെ കാണുക:",
    alsoClaims: "ക്ലെയിം സഹായം",
    alsoCalculators: "സൗജന്യ കാൽക്കുലേറ്ററുകൾ",
    alsoContact: "ബന്ധപ്പെടുക",
    popular: "ജനപ്രിയം",
    whatsIncluded: "ഉൾപ്പെടുന്നവ",
    enquireNow: "ഇപ്പോൾ അന്വേഷിക്കുക",
    callUs: "വിളിക്കുക",
    close: "അടയ്ക്കുക",

    svcHealth: "ആരോഗ്യം",
    svcLife: "ലൈഫ്",
    svcVehicle: "വാഹനം",
    svcPassport: "പാസ്‌പോർട്ട്",
    svcPan: "പാൻ കാർഡ്",
    svcLoans: "ലോൺ",
    svcOther: "മറ്റുള്ളവ",

    svcHealthTitle: "ഹെൽത്ത് ഇൻഷുറൻസ്",
    svcLifeTitle: "ലൈഫ് ഇൻഷുറൻസ്",
    svcVehicleTitle: "വാഹന ഇൻഷുറൻസ്",
    svcPassportTitle: "പാസ്‌പോർട്ട് സേവനങ്ങൾ",
    svcPanTitle: "പാൻ കാർഡ് സേവനങ്ങൾ",
    svcLoansTitle: "ലോൺ അഡ്വൈസറി",
    svcOtherTitle: "മറ്റ് ധനകാര്യ സേവനങ്ങൾ",

    svcHealthDesc:
      "വ്യക്തികൾക്കും കുടുംബങ്ങൾക്കും മുതിർന്ന പൗരന്മാർക്കും ക്യാഷ്‌ലെസ് ആശുപത്രി ശൃംഖലയോടുകൂടിയ സമഗ്ര ആരോഗ്യ പരിരക്ഷ.",
    svcLifeDesc:
      "നിങ്ങളുടെ ലക്ഷ്യങ്ങൾക്കനുസരിച്ച് ടേം, സേവിംഗ്സ്, ചൈൽഡ്, റിട്ടയർമെന്റ്, നിക്ഷേപ പദ്ധതികൾ.",
    svcVehicleDesc:
      "കാർ, ബൈക്ക്, കൊമേഴ്‌സ്യൽ വാഹന പരിരക്ഷ — പുതുക്കലും ക്ലെയിം സഹായവും.",
    svcPassportDesc:
      "പുതിയ പാസ്‌പോർട്ട്, പുതുക്കൽ, തത്കാൽ മാർഗനിർദേശം, ട്രാക്കിംഗ് ഉൾപ്പെടെയുള്ള സമ്പൂർണ സഹായം.",
    svcPanDesc:
      "പുതിയ പാൻ, തിരുത്തലുകൾ, ഡ്യൂപ്ലിക്കേറ്റ്, പാൻ–ആധാർ ലിങ്കിംഗ് മാർഗനിർദേശം.",
    svcLoansDesc:
      "വ്യക്തിഗത, ഭവന, ബിസിനസ്, വിദ്യാഭ്യാസ, വാഹന, സ്വർണ്ണ വായ്പ യോഗ്യതാ മാർഗനിർദേശം.",
    svcOtherDesc:
      "യാത്ര, ഭവന, അപകടം, വാണിജ്യ, പ്രോപ്പർട്ടി ഇൻഷുറൻസും ഡോക്യുമെന്റ് സഹായവും.",

    whyEyebrow: "എന്തുകൊണ്ട് ഞങ്ങൾ",
    whyTitle: "എന്തുകൊണ്ട് നിർമാല്യം ഇൻഷുറൻസ്",
    whySubtitle:
      "ആദ്യ കൂടിയാലോചന മുതൽ ക്ലെയിം സെറ്റിൽമെന്റ് വരെ — വ്യക്തവും വേഗത്തിലുള്ളതുമായ സഹായം.",

    servicesEyebrow: "ഞങ്ങളുടെ സേവനങ്ങൾ",
    servicesTitle: "ഇൻഷുറൻസ് & ധനകാര്യ പരിഹാരങ്ങൾ",
    servicesSubtitle: "താഴെ ഒരു സേവനം തിരഞ്ഞെടുക്കുക — ലളിതമായ ഭാഷയിൽ ഘട്ടം ഘട്ടമായി സഹായിക്കാം.",
    viewAllServices: "എല്ലാ സേവനങ്ങളും",

    partnersEyebrow: "പങ്കാളികൾ",
    partnersTitle: "ഇൻഷുറൻസ് പങ്കാളികൾ",
    partnersNote:
      "പങ്കാളി ബ്രാൻഡുകൾ താരതമ്യ ഉപദേശത്തിന് മാത്രം — ഉടമസ്ഥതയോ ഔദ്യോഗിക അഫിലിയേഷനോ അല്ല.",

    claimsEyebrow: "ക്ലെയിം സഹായം",
    claimsTitle: "ലളിതമായ 4 ഘട്ട ക്ലെയിം സഹായം",
    claimsSubtitle: "ക്ലെയിം സമയത്തെ സമ്മർദ്ദം കുറയ്ക്കാനും വ്യക്തത വർധിപ്പിക്കാനുമുള്ള സഹായം.",
    startClaim: "ക്ലെയിം സഹായം ആരംഭിക്കുക",
    step: "ഘട്ടം",

    calcEyebrow: "ഇൻഷുറൻസ് കാൽക്കുലേറ്റർ",
    calcTitle: "പ്രീമിയം, കവർ, EMI ഉടൻ കണക്കാക്കുക",
    calcSubtitle:
      "ഉപദേശകരെ സമീപിക്കുന്നതിന് മുമ്പ് കവറേജും വായ്പാ ശേഷിയും ആസൂത്രണം ചെയ്യാൻ കാൽക്കുലേറ്ററുകൾ ഉപയോഗിക്കുക.",
    openCalculators: "കാൽക്കുലേറ്ററുകൾ തുറക്കുക",

    testimonialsEyebrow: "അഭിപ്രായങ്ങൾ",
    testimonialsTitle: "കുടുംബങ്ങളും പ്രൊഫഷണലുകളും വിശ്വസിക്കുന്നു",

    faqEyebrow: "പതിവ് ചോദ്യങ്ങൾ",
    faqTitle: "പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ",
    viewAllFaqs: "എല്ലാ ചോദ്യങ്ങളും",

    blogEyebrow: "പുതിയ ബ്ലോഗ്",
    blogTitle: "അറിവുകളും ഗൈഡുകളും",
    viewAllPosts: "എല്ലാ പോസ്റ്റുകളും",

    contactEyebrow: "ബന്ധപ്പെടുക",
    contactTitle: "സന്ദർശിക്കുക അല്ലെങ്കിൽ ബന്ധപ്പെടുക",
    officeAddress: "ഓഫീസ് വിലാസം",
    phone: "ഫോൺ",
    email: "ഇമെയിൽ",
    businessHours: "പ്രവൃത്തി സമയം",
    sendMessage: "സന്ദേശം അയയ്ക്കുക",
    sendHint: "കൂടിയാലോചന, ക്വോട്ട്, അല്ലെങ്കിൽ സേവന സഹായം അഭ്യർത്ഥിക്കുക.",
    fullName: "പൂർണ്ണ നാമം",
    phoneNumber: "ഫോൺ നമ്പർ",
    emailOptional: "ഇമെയിൽ (ഓപ്ഷണൽ)",
    selectService: "താൽപ്പര്യമുള്ള സേവനം തിരഞ്ഞെടുക്കുക",
    howCanHelp: "എങ്ങനെ സഹായിക്കാം?",
    submitEnquiry: "അന്വേഷണം സമർപ്പിക്കുക",
    thankYou: "നന്ദി. ഞങ്ങളുടെ ടീം ഉടൻ ബന്ധപ്പെടും.",

    footerSpread: "വാർത്ത പരത്താൻ സഹായിക്കൂ",
    footerSpreadSub: "ഫോളോ ചെയ്യുക, ലൈക്ക് ചെയ്യുക, പോസ്റ്റ് ചെയ്യുക. നിങ്ങളുമായി സംവദിക്കാൻ ഞങ്ങൾക്ക് സന്തോഷം.",
    footerAbout:
      "കേരളത്തിലെ വ്യക്തികൾക്കും കുടുംബങ്ങൾക്കും വിദ്യാർത്ഥികൾക്കും പ്രൊഫഷണലുകൾക്കും ബിസിനസുകൾക്കും വിശ്വസ്ത ഇൻഷുറൻസ് പരിഹാരങ്ങളും ധനകാര്യ ഉപദേശവും.",
    quickLinks: "ദ്രുത ലിങ്കുകൾ",
    services: "സേവനങ്ങൾ",
    contact: "ബന്ധപ്പെടുക",
    footerLegal:
      "ഇൻഷുറൻസ് സോളിസിറ്റേഷന്റെ വിഷയമാണ്. പങ്കാളി ബ്രാൻഡുകൾ താരതമ്യ ഉപദേശത്തിന് മാത്രം.",
    allRights: "എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.",

    langEn: "English",
    langMl: "മലയാളം",
  },
} as const;

export type DictKey = keyof typeof dict.en;
export type Dictionary = (typeof dict)[Lang];

const NAV_KEY: Record<string, DictKey> = {
  "/": "navHome",
  "/services": "navServices",
  "/calculators": "navCalculators",
  "/claims": "navClaims",
  "/blog": "navBlog",
  "/faq": "navFaq",
  "/contact": "navContact",
};

const SERVICE_LABEL: Record<string, DictKey> = {
  "health-insurance": "svcHealth",
  "life-insurance": "svcLife",
  "vehicle-insurance": "svcVehicle",
  "passport-services": "svcPassport",
  "pan-card-services": "svcPan",
  "loan-advisory": "svcLoans",
  "other-financial-services": "svcOther",
};

const SERVICE_TITLE: Record<string, DictKey> = {
  "health-insurance": "svcHealthTitle",
  "life-insurance": "svcLifeTitle",
  "vehicle-insurance": "svcVehicleTitle",
  "passport-services": "svcPassportTitle",
  "pan-card-services": "svcPanTitle",
  "loan-advisory": "svcLoansTitle",
  "other-financial-services": "svcOtherTitle",
};

const SERVICE_DESC: Record<string, DictKey> = {
  "health-insurance": "svcHealthDesc",
  "life-insurance": "svcLifeDesc",
  "vehicle-insurance": "svcVehicleDesc",
  "passport-services": "svcPassportDesc",
  "pan-card-services": "svcPanDesc",
  "loan-advisory": "svcLoansDesc",
  "other-financial-services": "svcOtherDesc",
};

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dictionary;
  navLabel: (href: string, fallback: string) => string;
  serviceLabel: (slug: string, fallback: string) => string;
  serviceTitle: (slug: string, fallback: string) => string;
  serviceDesc: (slug: string, fallback: string) => string;
} | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (saved === "en" || saved === "ml") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "ml" ? "ml" : "en";
    localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);

  const t = dict[lang];

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
      navLabel: (href: string, fallback: string) => {
        const key = NAV_KEY[href];
        return key ? t[key] : fallback;
      },
      serviceLabel: (slug: string, fallback: string) => {
        const key = SERVICE_LABEL[slug];
        return key ? t[key] : fallback;
      },
      serviceTitle: (slug: string, fallback: string) => {
        const key = SERVICE_TITLE[slug];
        return key ? t[key] : fallback;
      },
      serviceDesc: (slug: string, fallback: string) => {
        const key = SERVICE_DESC[slug];
        return key ? t[key] : fallback;
      },
    }),
    [lang, setLang, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-full border border-white/30 bg-black/35 p-0.5 text-xs font-semibold backdrop-blur-sm ${className}`}
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`rounded-full px-2.5 py-1 transition ${
          lang === "en"
            ? "bg-white/15 text-white ring-1 ring-white/50"
            : "text-white/65 hover:text-white"
        }`}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("ml")}
        className={`rounded-full px-2.5 py-1 transition ${
          lang === "ml"
            ? "bg-white/15 text-white ring-1 ring-white/50"
            : "text-white/65 hover:text-white"
        }`}
        aria-pressed={lang === "ml"}
      >
        മല
      </button>
      <span className="sr-only">
        {lang === "en" ? t.langEn : t.langMl}
      </span>
    </div>
  );
}
