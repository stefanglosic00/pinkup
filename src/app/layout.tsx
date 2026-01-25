import type { Metadata } from "next";
import { Outfit, Inter, Caveat } from "next/font/google";
import "./globals.css";

// 1. Clinical/Geometric Headings
const outfit = Outfit({ 
  subsets: ["latin"], 
  variable: "--font-outfit",
  display: "swap",
  weight: ["200", "300", "400", "500"], // Lighter weights for elegance
});

// 2. Neutral Body Text
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400"],
});

// 3. Handwritten Micro-Details
const caveat = Caveat({ 
  subsets: ["latin"], 
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pink Up Studio | Arta Micropigmentării",
  description: "Studio specializat în micropigmentare sprâncene, buze și eyeliner în București. Rezultate naturale, tehnici moderne.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${inter.variable} ${caveat.variable} font-body antialiased bg-pinkup-base text-pinkup-charcoal`}
        suppressHydrationWarning={true}
      >
        {children}
      </body>
    </html>
  );
}