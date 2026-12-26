import type { Metadata } from "next";
import "./globals.css";
import { fontVariablesClass } from "@/fonts";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { AmbientGrid } from "@/components/visualizations/AmbientGrid";
import {
  CustomCursor,
  MotionProvider,
  ScrollProgressBar,
} from "@/components/motion/MotionPrimitives";
import { profile, SITE_URL } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.brand} — ${profile.name} | ${profile.shortRole}`,
    template: `%s — ${profile.brand}`,
  },
  description: profile.heroSubtitle,
  alternates: {
    canonical: SITE_URL,
  },
  keywords: [
    "Sachin Kanna M",
    "SACHIN.OS",
    "Software Engineering",
    "Applied AI",
    "ContextOS",
    "AgentShield",
    "Giggle Gallery",
    "Civora",
    "KISH",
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
      className={`${fontVariablesClass} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F3F5F8] font-sans text-[#0F141C] selection:bg-[#0047FF] selection:text-[#FFFFFF]">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded focus:border focus:border-[#0047FF] focus:bg-[#0F141C] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#F3F5F8]"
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
