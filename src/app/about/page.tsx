import React from "react";
import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent";
import JsonLd from "@/components/JsonLd";
import {
  PAGE_SEO,
  SITE_URL,
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_SEO.about.title,
  },
  description: PAGE_SEO.about.description,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/about`,
    title: PAGE_SEO.about.title,
    description: PAGE_SEO.about.description,
    images: [
      {
        url: "/images/seo-logo.png",
        width: 1002,
        height: 1024,
        alt: "About Al-Muntazir Technical Training & Trade Center, Kot Addu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_SEO.about.title,
    description: PAGE_SEO.about.description,
    images: ["/images/seo-logo.png"],
  },
};

export default function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);
  const pageSchema = buildWebPageSchema({
    type: "AboutPage",
    name: PAGE_SEO.about.title,
    description: PAGE_SEO.about.description,
    path: "/about",
  });

  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumbSchema} />
      <AboutContent />
    </>
  );
}
