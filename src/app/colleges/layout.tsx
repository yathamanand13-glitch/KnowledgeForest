
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore Colleges | Academic Resources – KnowledgeForest",
  description:
    "Explore colleges and universities on KnowledgeForest. Discover academic resources, study materials, notes, and learning content shared by faculty.",
  alternates: {
    canonical: "/colleges",
  },
  openGraph: {
    title: "Explore Colleges | KnowledgeForest",
    description:
      "Discover colleges and explore academic resources shared by faculty.",
    url: "/colleges",
    type: "website",
  },
};

export default function CollegesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
