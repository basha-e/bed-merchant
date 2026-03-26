import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Navigation from "@/components/Navigation/Navigation";
import Footer from "@/components/Footer/Footer";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Babu Beds - Premium Cotton Bedding & Custom Mattresses",
  description: "Experience the art of handcrafted cotton bedding. Explore our collection of premium mattresses, pillows, and custom-designed bedding solutions crafted with timeless elegance.",
  keywords: ["cotton mattresses", "custom bedding", "premium pillows", "handcrafted mattresses", "sofa cushions", "Babu Beds"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <body>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
