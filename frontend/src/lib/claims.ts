export const API_BASE =
  (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api").replace(/\/$/, "");

export const CLAIM_DOC_TYPES = [
  { value: "policy_copy", label: "Policy Copy", required: true },
  { value: "id_proof", label: "Aadhaar Card / PAN Card", required: true },
  { value: "claim_form", label: "Claim Form", required: false },
  { value: "fir", label: "FIR (Optional)", required: false },
  { value: "medical_bills", label: "Medical Bills", required: false },
  { value: "hospital_reports", label: "Hospital Reports", required: false },
  { value: "vehicle_rc", label: "Vehicle RC", required: false },
  { value: "driving_licence", label: "Driving Licence", required: false },
  { value: "media", label: "Photos / Videos", required: false },
  { value: "other", label: "Other Supporting Documents", required: false },
] as const;

export const CLAIM_TYPES = [
  { value: "health", label: "Health" },
  { value: "motor", label: "Motor" },
  { value: "life", label: "Life" },
  { value: "travel", label: "Travel" },
  { value: "home", label: "Home" },
  { value: "fire", label: "Fire" },
  { value: "marine", label: "Marine" },
  { value: "other", label: "Other" },
] as const;

export const INSURERS = [
  "LIC",
  "HDFC Life",
  "ICICI Prudential",
  "SBI Life",
  "Max Life",
  "Bajaj Allianz",
  "Tata AIA",
  "ICICI Lombard",
  "HDFC ERGO",
  "Star Health",
  "Care Health",
  "Niva Bupa",
  "ACKO",
  "Go Digit",
  "Reliance General",
  "Other",
];

export const POLICY_TYPES = [
  "Health Insurance",
  "Family Floater",
  "Term Life",
  "Car Comprehensive",
  "Two Wheeler",
  "Travel Insurance",
  "Home Insurance",
  "Other",
];

export const ALLOWED_FILE_EXT = ["pdf", "jpg", "jpeg", "png", "doc", "docx"];
export const MAX_FILE_MB = 20;

export type ClaimFormState = {
  full_name: string;
  mobile: string;
  email: string;
  address: string;
  insurance_company: string;
  policy_number: string;
  policy_type: string;
  policy_holder_name: string;
  claim_type: string;
  incident_date: string;
  incident_location: string;
  description: string;
};

export type UploadItem = {
  id: string;
  docType: string;
  file: File;
  previewUrl?: string;
  progress: number;
  error?: string;
};

export const emptyClaimForm = (): ClaimFormState => ({
  full_name: "",
  mobile: "",
  email: "",
  address: "",
  insurance_company: "",
  policy_number: "",
  policy_type: "",
  policy_holder_name: "",
  claim_type: "",
  incident_date: "",
  incident_location: "",
  description: "",
});

export function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export function isValidMobile(v: string) {
  const digits = v.replace(/\D/g, "");
  const ten = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(ten);
}

export function validateFile(file: File): string | null {
  const ext = file.name.split(".").pop()?.toLowerCase() || "";
  if (!ALLOWED_FILE_EXT.includes(ext)) {
    return "Only PDF, JPG, PNG, DOC, DOCX allowed";
  }
  if (file.size > MAX_FILE_MB * 1024 * 1024) {
    return `Max ${MAX_FILE_MB} MB per file`;
  }
  return null;
}
