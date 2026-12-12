import React from "react";
import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import JsonLd from "@/components/JsonLd";
import { DataService } from "@/lib/data-service";
import {
  PAGE_SEO,
  SITE_URL,
  buildFaqSchema,
  buildWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_SEO.home.title,
  },
  description: PAGE_SEO.home.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title: PAGE_SEO.home.title,
    description: PAGE_SEO.home.description,
    images: [
      {
        url: "/images/seo-logo.png",
        width: 1002,
        height: 1024,
        alt: "Al-Muntazir Technical Training & Trade Center, Kot Addu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_SEO.home.title,
    description: PAGE_SEO.home.description,
    images: ["/images/seo-logo.png"],
  },
};

export default async function HomePage() {
  const settings = await DataService.getInstituteSettings();
  const faqSchema = buildFaqSchema(settings.faqs || []);
  const pageSchema = buildWebPageSchema({
    type: "WebPage",
    name: PAGE_SEO.home.title,
    description: PAGE_SEO.home.description,
    path: "/",
  });

  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={faqSchema} />
      <HomeClient />
    </>
  );
}
