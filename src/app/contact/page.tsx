import React from "react";
import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";
import JsonLd from "@/components/JsonLd";
import {
  PAGE_SEO,
  SITE_URL,
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_SEO.contact.title,
  },
  description: PAGE_SEO.contact.description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/contact`,
    title: PAGE_SEO.contact.title,
    description: PAGE_SEO.contact.description,
    images: [
      {
        url: "/images/seo-logo.png",
        width: 1002,
        height: 1024,
        alt: "Admission & Contact - Al-Muntazir TTC Kot Addu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_SEO.contact.title,
    description: PAGE_SEO.contact.description,
    images: ["/images/seo-logo.png"],
  },
};

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact & Admissions", path: "/contact" },
  ]);
  const pageSchema = buildWebPageSchema({
    type: "ContactPage",
    name: PAGE_SEO.contact.title,
    description: PAGE_SEO.contact.description,
    path: "/contact",
  });

  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumbSchema} />
      <ContactClient />
    </>
  );
}
