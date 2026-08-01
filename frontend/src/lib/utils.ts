import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPhoneDisplay(phone: string) {
  return phone;
}

export const WHATSAPP_URL =
  "https://wa.me/916238155582?text=Hi%20Nirmalyam%20Insurance%2C%20I%20would%20like%20a%20consultation.";

export const TEL_URL = "tel:+916238155582";
