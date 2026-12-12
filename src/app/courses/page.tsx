import React from "react";
import type { Metadata } from "next";
import CoursesClient from "@/components/CoursesClient";
import JsonLd from "@/components/JsonLd";
import { DataService } from "@/lib/data-service";
import {
  PAGE_SEO,
  SITE_URL,
  buildBreadcrumbSchema,
  buildCoursesSchema,
  buildWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_SEO.courses.title,
  },
  description: PAGE_SEO.courses.description,
  alternates: {
    canonical: "/courses",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/courses`,
    title: PAGE_SEO.courses.title,
    description: PAGE_SEO.courses.description,
    images: [
      {
        url: "/images/seo-logo.png",
        width: 1002,
        height: 1024,
        alt: "Technical Courses in Kot Addu - Al-Muntazir TTC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_SEO.courses.title,
    description: PAGE_SEO.courses.description,
    images: ["/images/seo-logo.png"],
  },
};

export default async function CoursesPage() {
  const courses = await DataService.getCourses();
  const coursesSchema = buildCoursesSchema(courses);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Technical Courses", path: "/courses" },
  ]);
  const pageSchema = buildWebPageSchema({
    type: "CollectionPage",
    name: PAGE_SEO.courses.title,
    description: PAGE_SEO.courses.description,
    path: "/courses",
  });

  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={coursesSchema} />
      <CoursesClient />
    </>
  );
}
