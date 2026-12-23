import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { person, site } from "@/content/profile";
import { Shell } from "@/components/Shell";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: `${person.name} — Portfolio`,
  authors: [{ name: person.name, url: person.linkedin }],
  keywords: ["Chung-Cheng Chiu", "Chris Chiu", "Principal AI/ML Engineer", "Foundation models", "Distributed systems", "ML evaluation", "JAX", "AXLearn", "Gemini", "Speech synthesis"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: person.name,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  colorScheme: "dark",
};

const introScript = `try{if(sessionStorage.getItem("cc-intro-seen")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="seen"}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  alternateName: person.shortName,
  jobTitle: "Principal AI/ML Engineer",
  sameAs: [person.linkedin],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "University of Southern California" },
    { "@type": "CollegeOrUniversity", name: "National Tsing Hua University" },
    { "@type": "CollegeOrUniversity", name: "National Cheng Kung University" },
  ],
  knowsAbout: ["Foundation models", "Distributed systems", "Evaluation", "Speech synthesis"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="bg-ink text-paper">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Shell>{children}</Shell>
        <div className="noise" aria-hidden />
      </body>
    </html>
  );
}
