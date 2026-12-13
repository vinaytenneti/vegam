import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { withBase } from "@/lib/paths";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter" });
// Display face for headlines and big numbers, on the website and in the app. Inter stays for body and UI text.
const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], axes: ["opsz"], variable: "--font-tight" });

export const metadata: Metadata = {
  title: "Vegham · Never miss a customer again",
  description:
    "Vegham is an AI voice agent that answers your calls and messages, speaks your customers' language, and remembers every person it talks to.",
  icons: { icon: withBase("/icon.svg") },
};

export const viewport: Viewport = { themeColor: "#03050e" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
