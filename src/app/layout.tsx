import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DESY - AI-Powered Design Systems for Vibecoders",
  description: "Create coherent, brand-aligned design systems through specialized AI agents. Stop fighting inconsistent AI-generated UIs.",
  keywords: ["design system", "AI", "vibecoding", "UI components", "brand design", "React", "Tailwind"],
  authors: [{ name: "DESY" }],
  openGraph: {
    title: "DESY - Design Systems That Actually Work Together",
    description: "Create coherent, brand-aligned design systems through specialized AI agents.",
    url: "https://desy.ee",
    siteName: "DESY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DESY - AI-Powered Design Systems",
    description: "Create coherent, brand-aligned design systems through specialized AI agents.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
