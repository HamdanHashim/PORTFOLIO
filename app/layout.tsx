import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hamdan Hashim — Graphic, 3D & Motion · AI Artist",
  description:
    "Portfolio of Hamdan Hashim — graphic designer, 3D & motion artist, and AI creative.",
};

export const viewport: Viewport = {
  themeColor: "#050a1f",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="grain font-sans">{children}</body>
    </html>
  );
}
