import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./contexts/AuthContext";
import DeveloperCredit from "./components/DeveloperCredit";
import JsonLd from "./components/JsonLd";
import { SITE_URL } from "@/lib/site";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Asset Room | A Curated Library of Design & Development Resources",
    template: "%s | Asset Room",
  },

  description:
    "Discover and explore a curated library of UI kits, design systems, icon libraries, animation tools, component libraries, and useful resources for web developers and designers.",

  applicationName: "Asset Room",

  keywords: [
    "Asset Room",
    "design resources",
    "developer resources",
    "UI libraries",
    "UI component libraries",
    "design systems",
    "icon libraries",
    "animation libraries",
    "web development tools",
    "frontend resources",
    "React resources",
    "web design inspiration",
    "developer toolkit",
  ],

  openGraph: {
    title: "Asset Room | Design & Development Resources",
    description:
      "Your personal library of useful design and development resources. Discover UI kits, component libraries, animations, icons, and more.",
    url: SITE_URL,
    siteName: "Asset Room",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Asset Room | Design & Development Resources",
    description:
      "Explore a curated collection of UI kits, design systems, icons, animations, and developer tools.",
  },

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  creator: "Bushaan",
  publisher: "Asset Room",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${sourceSans.variable} ${cormorant.variable} antialiased bg-canvas text-ink`}
      >
        <JsonLd />
        <AuthProvider>
          {children}
          <DeveloperCredit />
        </AuthProvider>
      </body>
    </html>
  );
}
