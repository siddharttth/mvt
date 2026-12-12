import type { Metadata } from "next";
import { Fraunces, Figtree, Instrument_Serif, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });
// Landing page only
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const script = Caveat({ subsets: ["latin"], weight: "600", variable: "--font-script" }); // the coordinator's signature

export const metadata: Metadata = {
  title: "Curavia: treatment in India, handled end to end",
  description: "Compare hospital quotes, then let one coordinator run your whole stay in India: arrival, hotel, hospital and return.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${serif.variable} ${jakarta.variable} ${script.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
