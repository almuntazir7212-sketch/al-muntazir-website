import React from "react";
import type { Metadata } from "next";
import VerifyClient from "./VerifyClient";
import JsonLd from "@/components/JsonLd";
import {
  PAGE_SEO,
  SITE_URL,
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_SEO.verify.title,
  },
  description: PAGE_SEO.verify.description,
  alternates: {
    canonical: "/verify",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/verify`,
    title: PAGE_SEO.verify.title,
    description: PAGE_SEO.verify.description,
    images: [
      {
        url: "/images/seo-logo.png",
        width: 1002,
        height: 1024,
        alt: "Certificate Verification Online - Al-Muntazir TTC Kot Addu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_SEO.verify.title,
    description: PAGE_SEO.verify.description,
    images: ["/images/seo-logo.png"],
  },
};

export default function VerifyPortalPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Verify Certificate", path: "/verify" },
  ]);
  const pageSchema = buildWebPageSchema({
    type: "WebPage",
    name: PAGE_SEO.verify.title,
    description: PAGE_SEO.verify.description,
    path: "/verify",
  });

  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumbSchema} />
      <VerifyClient />
    </>
  );
}
