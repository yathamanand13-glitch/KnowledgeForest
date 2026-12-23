
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Academic Resources & Study Materials",
  description:
    "Explore academic notes, PDF documents, previous question papers, and learning materials shared by faculty on KnowledgeForest.",
  alternates: {
    canonical: "/resources",
  },
  openGraph: {
    title: "Academic Resources & Study Materials | KnowledgeForest",
    description:
      "Discover and access academic notes, PDFs, question papers, and educational resources.",
    url: "/resources",
    type: "website",
  },
};

export default function ResourcesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
