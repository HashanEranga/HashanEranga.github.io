import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import {
  certifications,
  education,
  profile,
  projects,
  publications,
  skillGroups,
} from "@/data/cv";
import "./globals.css";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const allKeywords = [
  "Hashan Eranga",
  "Hashan Eranga Perera",
  "H. E. Perera",
  "A. L. H. E. Perera",
  "AI Engineer",
  "AI Engineer Sri Lanka",
  "Generative AI Engineer",
  "RAG Engineer",
  "Agentic AI",
  "Machine Learning Engineer",
  "Semantic Kernel",
  "LangChain",
  "LangGraph",
  "Model Context Protocol",
  "MCP",
  "Langfuse",
  "LoRA",
  "QLoRA",
  "PredictGL",
  "Glycemic Load Machine Learning",
  "Nutrition & Food Science Emerald",
  "BIIRC 2025",
  "iPURSE 2025",
  "Cloud Solutions International",
  "Kingston University MSc AI",
  "University of Peradeniya Computer Engineering",
  "Colombo Sri Lanka",
];

export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  title: {
    default: `${profile.name} — ${profile.headline}`,
    template: `%s | ${profile.name} — AI Engineer`,
  },
  description: profile.summary,
  applicationName: `${profile.name} Portfolio`,
  category: "technology",
  keywords: allKeywords,
  authors: [{ name: profile.name, url: profile.website }],
  creator: profile.name,
  publisher: profile.name,
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Hashan",
    lastName: "Eranga",
    username: "HashanEranga",
    url: profile.website,
    title: `${profile.name} — ${profile.headline}`,
    description: profile.summary,
    siteName: `${profile.name} — AI Engineer Portfolio`,
    locale: "en_US",
    images: [
      {
        url: profile.ogImage,
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.headline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.headline}`,
    description: profile.summary,
    images: [
      {
        url: profile.ogImage,
        alt: `${profile.name} — ${profile.headline}`,
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090C" },
    { media: "(prefers-color-scheme: light)", color: "#F7F5F0" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `(function(){try{var s=localStorage.getItem('he-theme');var t=(s==='light'||s==='dark')?s:'dark';document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const knowsAbout = Array.from(
    new Set(skillGroups.flatMap((group) => group.items))
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${profile.website}/#website`,
        url: `${profile.website}/`,
        name: `${profile.name} — ${profile.headline}`,
        description: profile.summary,
        inLanguage: "en",
        publisher: {
          "@id": `${profile.website}/#person`,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${profile.website}/#profilepage`,
        url: `${profile.website}/`,
        name: `${profile.name} — ${profile.headline}`,
        description: profile.summary,
        inLanguage: "en",
        isPartOf: {
          "@id": `${profile.website}/#website`,
        },
        mainEntity: {
          "@id": `${profile.website}/#person`,
        },
      },
      {
        "@type": "Person",
        "@id": `${profile.website}/#person`,
        name: profile.name,
        alternateName: profile.alternateNames,
        jobTitle: profile.headline,
        description: profile.summary,
        url: `${profile.website}/`,
        image: `${profile.website}${profile.portraitJpg}`,
        email: profile.emailHref,
        telephone: profile.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Colombo",
          addressCountry: "LK",
        },
        worksFor: {
          "@type": "Organization",
          name: "Cloud Solutions International",
        },
        alumniOf: education.map((ed) => ({
          "@type": "CollegeOrUniversity",
          name: ed.institution,
        })),
        knowsAbout,
        hasCredential: [
          ...education.map((ed) => ({
            "@type": "EducationalOccupationalCredential",
            name: ed.degree,
            recognizedBy: {
              "@type": "CollegeOrUniversity",
              name: ed.institution,
            },
          })),
          ...certifications.map((cert) => ({
            "@type": "EducationalOccupationalCredential",
            name: cert.title,
            recognizedBy: {
              "@type": "Organization",
              name: cert.issuer,
            },
          })),
        ],
        sameAs: [profile.github, profile.linkedin, profile.researchGate],
      },
      ...publications.map((pub) => ({
        "@type": "ScholarlyArticle",
        "@id": `${profile.website}/research/${pub.slug}/#article`,
        url: `${profile.website}/research/${pub.slug}/`,
        headline: pub.title,
        name: pub.title,
        datePublished: pub.year,
        inLanguage: "en",
        isPartOf: {
          "@type": "PublicationVolume",
          name: pub.venueFull,
        },
        ...(pub.doiUrl ? { sameAs: pub.doiUrl, identifier: pub.doi } : {}),
        author: pub.authorsList.map((authorName) =>
          authorName.includes("Perera")
            ? { "@id": `${profile.website}/#person` }
            : { "@type": "Person", name: authorName }
        ),
        description: pub.summary,
      })),
      ...projects.map((proj) => ({
        "@type": "SoftwareSourceCode",
        "@id": `${profile.website}/projects/${proj.id}/#software`,
        url: `${profile.website}/projects/${proj.id}/`,
        name: proj.title,
        description: proj.bullets.join(" "),
        dateCreated: proj.year,
        programmingLanguage: proj.stack,
        ...(proj.repoUrl ? { codeRepository: proj.repoUrl } : {}),
        author: {
          "@id": `${profile.website}/#person`,
        },
      })),
    ],
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
