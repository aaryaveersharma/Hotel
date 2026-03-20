import type { Metadata } from "next";
import { Fraunces, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: "Hotel Safar Inn | A Culinary Journey in Raipur",
  description: "Experience exquisite dining and luxury at Hotel Safar Inn, located in Koteshwar Nagar, Raipur. Discover a menu crafted for the discerning palate.",
  keywords: ["Raipur Restaurant", "Hotel Safar Inn", "Fine Dining Raipur", "Indian Cuisine", "Raipur Food"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${bricolage.variable}`}>
      <body className="antialiased bg-noise">
        {children}
      </body>
    </html>
  );
}
