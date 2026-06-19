import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "UrbanRoof | Premium Architectural Building Diagnostics & Waterproofing",
  description: "Operating across Pune, Mumbai, Bengaluru, Hyderabad, Chennai, Ahmedabad, and Delhi. Certified civil engineers diagnose moisture seepage and execute target crystalline structural seals.",
  keywords: [
    "building diagnostics",
    "home inspection India",
    "waterproofing services",
    "leak detection",
    "structural restoration",
    "Doctor of Building"
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-bg text-brand-fg font-sans selection:bg-brand-cyan/20 selection:text-brand-cyan plaster-grain">
        {children}
      </body>
    </html>
  );
}

