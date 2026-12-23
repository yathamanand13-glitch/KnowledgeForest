
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://knowledge-forest-eight.vercel.app"),

  title: {
    default: "KnowledgeForest | Academic Resources & Study Materials",
    template: "%s | KnowledgeForest",
  },

  description:
    "Discover, access, and share academic resources, study materials, notes, and learning resources with KnowledgeForest — a collaborative platform for students and faculty.",

  applicationName: "KnowledgeForest",

  keywords: [
    "KnowledgeForest",
    "Knowledge Forest",
    "study materials",
    "free study materials",
    "academic resources",
    "student resources",
    "college notes",
    "faculty resources",
    "educational platform",
    "learning resources",
    "question papers",
    "academic PDFs",
  ],

  openGraph: {
    title: "KnowledgeForest | Academic Resources & Study Materials",
    description:
      "Discover and share academic resources, notes, and study materials with students and faculty.",
    url: "https://knowledge-forest-eight.vercel.app",
    siteName: "KnowledgeForest",
    type: "website",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "KnowledgeForest | Academic Resources",
    description:
      "Discover and share academic resources and study materials.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://knowledge-forest-eight.vercel.app/#organization",
      name: "KnowledgeForest",
      alternateName: "Knowledge Forest",
      url: "https://knowledge-forest-eight.vercel.app",
      description:
        "KnowledgeForest is an academic resource-sharing platform connecting students and faculty through study materials, college notes, question papers, and educational resources.",
    },
    {
      "@type": "WebSite",
      "@id": "https://knowledge-forest-eight.vercel.app/#website",
      name: "KnowledgeForest",
      alternateName: "Knowledge Forest",
      url: "https://knowledge-forest-eight.vercel.app",
      description:
        "Discover and share academic study materials, notes, question papers, and educational resources.",
      publisher: {
        "@id": "https://knowledge-forest-eight.vercel.app/#organization",
      },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
