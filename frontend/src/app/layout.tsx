import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Providers } from "@/components/providers";
import { GoogleAnalytics } from "@/components/analytics";
import { SITE } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nirmalyaminsurance.com"),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Nirmalyam Insurance in Alathur, Palakkad provides trusted insurance solutions and financial advisory for individuals, families, and businesses across Kerala.",
  keywords: [
    "Nirmalyam Insurance",
    "insurance Alathur",
    "Palakkad insurance advisor",
    "health insurance Kerala",
    "vehicle insurance",
    "passport services Palakkad",
    "PAN card assistance",
    "loan advisory Kerala",
  ],
  openGraph: {
    title: SITE.name,
    description: SITE.tagline,
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-full flex flex-col antialiased">
        <Providers>
          {children}
          <GoogleAnalytics />
        </Providers>
      </body>
    </html>
  );
}
