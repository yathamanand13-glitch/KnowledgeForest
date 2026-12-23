import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trending Academic Resources",
  description:
    "Discover trending academic resources, popular study materials, top subjects, colleges, and faculty contributors on KnowledgeForest.",
  alternates: {
    canonical: "/trending",
  },
  openGraph: {
    title: "Trending Academic Resources | KnowledgeForest",
    description:
      "Explore popular academic resources, trending subjects, top colleges, and faculty contributors.",
    url: "/trending",
    type: "website",
  },
};

export default function TrendingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
