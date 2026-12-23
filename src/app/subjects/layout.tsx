
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore Academic Subjects | KnowledgeForest",
  description:
    "Explore colleges, universities, and their academic subjects on KnowledgeForest. Discover subject-wise study materials and educational resources.",
  alternates: {
    canonical: "/subjects",
  },
  openGraph: {
    title: "Explore Academic Subjects | KnowledgeForest",
    description:
      "Browse colleges and discover academic subjects and learning resources.",
    url: "/subjects",
    type: "website",
  },
};

export default function SubjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
