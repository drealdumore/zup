import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const blanka = localFont({
  src: "../public/fonts/blanka.otf",
  variable: "--font-blanka",
});

const bodar = localFont({
  src: "../public/fonts/bodar.otf",
  variable: "--font-bodar",
});

const dmSans = localFont({
  src: "../public/fonts/DMSans.ttf",
  variable: "--font-dm-sans",
});

const instrumentSerif = localFont({
  src: "../public/fonts/InstrumentSerif.ttf",
  variable: "--font-instrument-serif",
});

const metro = localFont({
  src: "../public/fonts/Metro.otf",
  variable: "--font-metro",
});

export const metadata: Metadata = {
  title: "Thank You Card Generator",
  description: "Create beautiful personalized thank you cards using high-quality images from Unsplash",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${blanka.variable} ${bodar.variable} ${dmSans.variable} ${instrumentSerif.variable} ${metro.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
