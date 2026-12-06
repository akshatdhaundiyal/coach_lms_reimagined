import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Inter is the face Coach itself ships; the previous Geist variable was never loaded.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Coach Reimagined | Masters' Union LMS",
  description: "Modular, database-backed redesign of Coach LMS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
