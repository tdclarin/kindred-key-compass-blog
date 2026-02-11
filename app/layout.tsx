import type React from "react";
import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _lora = Lora({ subsets: ["latin"], variable: "--font-lora" });
const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Kindred Key Compass | Guiding Families Toward Empowered Living",
  description:
    "At Kindred Key Compass, we provide families with compassionate guidance, unwavering support, and meaningful resources to help them navigate life's challenges and opportunities with confidence and connection.",
  icons: {
    icon: [
      {
        url: "/logo-kindred-key-compass.png",
        sizes: "64x64",
        type: "image/png",
      },
    ],
    apple: "/logo-kindred-key-compass.png",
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
        className={`${_lora.variable} ${_inter.variable} font-serif antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
