import { Bricolage_Grotesque, Instrument_Sans, Instrument_Serif, DM_Mono, Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import "./sections.css";
import "./buttons.css";

// Expressive, tightly-set display face for the big headlines.
const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
// Dashboard type: Plus Jakarta Sans for headings, Inter for body text.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-jakarta", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f6efe0" };

export const metadata = {
  title: "CampusCast: one feed, filtered for you",
  description:
    "CampusCast is a smart campus announcement platform. Filter by department, year, club and urgency, and find hackathon teams, notes, mentors and more.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${serif.variable} ${jakarta.variable} ${inter.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
