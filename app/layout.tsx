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
  title: "Liquid Glass Demo - Login Page",
  description: "Testing Liquid Glass UI components from registry",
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
        {/* SVG Filters for Liquid Glass Refraction Effect (Chromium only) */}
        <svg
          style={{ position: "absolute", width: 0, height: 0 }}
          aria-hidden="true"
        >
          <defs>
            <filter id="liquid-refract">
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="1"
                result="blur"
              />
              <feImage href="/displacement-map.svg" result="map" />
              <feDisplacementMap
                in="blur"
                in2="map"
                scale="35"
                xChannelSelector="R"
                yChannelSelector="G"
                result="displacement"
              />
            </filter>
          </defs>
        </svg>
        {children}
      </body>
    </html>
  );
}
