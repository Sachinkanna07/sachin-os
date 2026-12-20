import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { AmbientGrid } from "@/components/visualizations/AmbientGrid";
import {
  CustomCursor,
  MotionProvider,
} from "@/components/motion/MotionPrimitives";
import { profile, SITE_URL } from "@/data/profile";

const inter = localFont({
  src: [
    { path: "../fonts/inter-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/inter-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: [
    { path: "../fonts/space-grotesk-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/space-grotesk-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    { path: "../fonts/jetbrains-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/jetbrains-mono-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.brand} — ${profile.name} | ${profile.shortRole}`,
    template: `%s — ${profile.brand}`,
  },
  description: profile.heroSubtitle,
  keywords: [
    "Sachin Kanna M",
    "SACHIN.OS",
    "Software Engineering",
    "Applied AI",
    "ContextOS",
    "AgentShield",
    "Giggle Gallery",
    "KPR Institute of Engineering and Technology",
  ],
  openGraph: {
    title: `${profile.brand} — ${profile.name}`,
    description: profile.tagline,
    url: SITE_URL,
    siteName: profile.brand,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#060A13] text-[#F8FAFC] selection:bg-[#67E8F9]/20 selection:text-[#67E8F9]">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#67E8F9] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#080D18]"
          >
            Skip to main content
          </a>
          <AmbientGrid />
          <CustomCursor />
          <Navbar />
          <main id="main-content" className="relative z-10 flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
