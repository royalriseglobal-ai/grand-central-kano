import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Grand Central Hotel Kano | Luxury Stays & Events",
  description:
    "Editorial hospitality concept preview for Grand Central Hotel Kano on Bompai Road, Nassarawa.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-[#F7F4EE] font-sans text-[#171513] antialiased selection:bg-[#C69C53]/25">
        {children}
      </body>
    </html>
  );
}
