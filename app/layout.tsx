import type { Metadata } from "next";
import localFont from "next/font/local";
import { DM_Sans, Handlee, Inter, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

// Inter: Medium (500), Semibold (600), Bold (700)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// DM Sans: Medium (500)
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["500"],
});

// Handlee: Regular (400)
const handlee = Handlee({
  variable: "--font-handlee",
  subsets: ["latin"],
  weight: ["400"],
});

const canduRounded = localFont({
  src: "../public/fonts/CanduRounded.ttf",
  variable: "--font-candu-rounded",
});

const gotham = localFont({
  src: "../public/fonts/GothamMedium.otf",
  variable: "--font-gotham",
});

export const metadata: Metadata = {
  title: "Original Flava Kidz | Caribbean Cooking Classes",
  description:
    "Caribbean cooking classes for kids and parents. Build confidence, celebrate culture, and make lasting memories together.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${dmSans.variable} ${handlee.variable} ${canduRounded.variable} ${gotham.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
