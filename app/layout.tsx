import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LightRays from "@/component/LightRays";
import Navbar from "@/component/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Event Center",
  description: "The Center For Every Event",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
    >
      <body className="min-h-full flex flex-col">

      <Navbar />

      <div className="absolute inset-0 top-0 z[-1] min-h-screen">
        <LightRays
            raysOrigin="top-center-offset"
            raysColor="#4834d7"
            raysSpeed={1.6}
            lightSpread={1.2}
            rayLength={3}
            followMouse={true}
            mouseInfluence={0.5}
            noiseAmount={0.25}
            distortion={0.4}
            className="custom-rays"
            pulsating={false}
            fadeDistance={1.2}
            saturation={1.5}
        />
      </div>
      <main>
        {children}

      </main>

      </body>
    </html>
  );
}
