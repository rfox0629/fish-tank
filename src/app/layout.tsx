import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { FishTankProvider } from "@/components/app/fish-tank-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fish Tank",
  description: "Standalone internal idea pipeline for Ryan and Gavriil.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <FishTankProvider>{children}</FishTankProvider>
      </body>
    </html>
  );
}
