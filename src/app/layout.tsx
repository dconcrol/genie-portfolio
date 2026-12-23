import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { person, site } from "@/content/profile";
import { StoryShell } from "@/components/story/StoryShell";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${person.name}` },
  description: site.description,
  applicationName: `${person.name} — Portfolio`,
  authors: [{ name: person.name, url: person.linkedin }],
  keywords: [
    "Chris Chiu",
    "Principal AI/ML Engineer",
    "Machine Learning Engineer",
    "Foundation Models",
    "Speech AI",
    "Audio AI",
    "JAX",
    "Apple",
    "Google DeepMind",
    "Google Brain",
  ],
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
  alternateName: person.fullName,
  jobTitle: person.role,
  email: `mailto:${person.email}`,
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
        <StoryShell>{children}</StoryShell>
        <div className="noise" aria-hidden />
      </body>
    </html>
  );
}
