import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TN47 Perfume — Iconic Indian Scents | Interactive 3D Showcase",
  description:
    "TN47 Perfume: A scroll-driven 3D perfume showcase featuring iconic Indian fragrances: Fogg, Denver, KS Spark, Wild Stone, Park Avenue, and Engage.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#eee4da] text-[#2b1416] selection:bg-[#6e1a1e] selection:text-[#eee4da] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
