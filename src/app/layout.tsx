import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { person, site } from "@/content/profile";
import { Shell } from "@/components/Shell";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${person.fullName}` },
  description: site.description,
  applicationName: `${person.fullName} — Portfolio`,
  authors: [{ name: person.fullName, url: person.linkedin }],
  keywords: [
    "Chung-Cheng Chiu",
    "Chris Chiu",
    "Principal AI/ML Engineer",
    "Foundation models",
    "Distributed systems",
    "Model evaluation",
    "JAX",
    "Speech synthesis",
    "Apple",
    "Google DeepMind",
    "Google Brain",
  ],
  openGraph: {
    type: "profile",
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: person.fullName,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.fullName,
  alternateName: person.name,
  jobTitle: person.role,
  address: { "@type": "PostalAddress", addressLocality: "Palo Alto", addressRegion: "CA", addressCountry: "US" },
  sameAs: [person.linkedin],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "University of Southern California" },
    { "@type": "CollegeOrUniversity", name: "National Tsing Hua University" },
    { "@type": "CollegeOrUniversity", name: "National Cheng Kung University" },
  ],
  knowsAbout: person.focus,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="bg-paper text-ink antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
