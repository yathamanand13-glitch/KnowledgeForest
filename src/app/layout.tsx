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
    "academic resources",
    "study materials",
    "student resources",
    "college notes",
    "faculty resources",
    "educational platform",
    "learning resources",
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


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
  <ThemeProvider>
    {children}
  </ThemeProvider>
</body>
    </html>
  );
}
