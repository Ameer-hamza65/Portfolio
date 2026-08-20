import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-config";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Ameer Hamza across AI, full-stack web apps, cloud deployment, and developer tooling.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Ameer Hamza",
    description:
      "Explore Ameer Hamza's projects in AI engineering, web development, and cloud systems.",
    url: `${siteUrl}/projects`,
    type: "website",
    siteName: "Ameer Hamza Portfolio",
    images: [
      {
        url: "/ameerHamzaPhoto.png",
        width: 1200,
        height: 630,
        alt: "Ameer Hamza Portfolio - Projects",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Ameer Hamza",
    description:
      "Explore Ameer Hamza's projects in AI engineering, web development, and cloud systems.",
    images: ["/ameerHamzaPhoto.png"],
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${siteUrl}/projects`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
