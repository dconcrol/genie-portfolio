import type { Metadata, Viewport } from "next";
import { person, site } from "@/content/profile";
import { Shell } from "@/components/Shell";
import "./globals.css";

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
  themeColor: "#faf7f2",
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
    <html lang="en">
      <body className="bg-paper text-ink antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
