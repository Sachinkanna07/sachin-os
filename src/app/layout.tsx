import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { AmbientGrid } from "@/components/visualizations/AmbientGrid";
import {
  CustomCursor,
  MotionProvider,
  ScrollProgressBar,
} from "@/components/motion/MotionPrimitives";
import { profile, SITE_URL } from "@/data/profile";

const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/instrument-serif-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/instrument-serif-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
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
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${profile.brand} — ${profile.name} | ${profile.shortRole}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.brand} — ${profile.name} | ${profile.shortRole}`,
    description: profile.heroSubtitle,
    images: ["/opengraph-image"],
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
      className={`${instrumentSerif.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F6F3EC] font-sans text-[#141413] selection:bg-[#C8F135] selection:text-[#141413]">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-[#141413] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#FAF8F4]"
          >
            Skip to main content
          </a>
          <ScrollProgressBar />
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
