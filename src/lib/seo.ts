import { INSTITUTE } from "@/data/institute";
import { Course, InstituteSettings } from "@/types/institute";

export const SITE_URL = `https://${INSTITUTE.domain}`;

export const PAGE_SEO = {
  home: {
    title: "Technical Training Institute in Kot Addu | Al-Muntazir TTC",
    description:
      "Al-Muntazir Technical Training Institute, Kot Addu (Licence H.213918-6). Welder, Pipe Fitter, Electrician & Plumber courses + Gulf jobs. 0314-4037212.",
    path: "/",
  },
  courses: {
    title: "Welder, Pipe Fitter & Electrician Courses in Kot Addu | Al-Muntazir",
    description:
      "Trade courses in Kot Addu: Multi Welder, 6G Welder, Pipe Fitter, Industrial Electrician, Plumber & Safety Officer. Admission Open — Al-Muntazir TTC.",
    path: "/courses",
  },
  about: {
    title: "About Al-Muntazir Technical Training & Trade Center | Kot Addu",
    description:
      "Government Licensed (H.213918-6) & Trademarked (909294) technical institute in Kot Addu led by Haji Imdad Hussain. Practical welding & trade courses.",
    path: "/about",
  },
  contact: {
    title: "Admission Open — Technical Courses in Kot Addu | Al-Muntazir",
    description:
      "Admission open in Kot Addu for short technical courses after Matric & FSc — practical training + overseas job pathways. WhatsApp 0314-4037212.",
    path: "/contact",
  },
  verify: {
    title: "Certificate Verification Online | Al-Muntazir TTC Kot Addu",
    description:
      "Verify Al-Muntazir Technical Training & Trade Center certificates online by QR code or certificate number. Govt. Licence H.213918-6, Trade Mark 909294, Kot Addu.",
    path: "/verify",
  },
};

export const CORE_SEO_KEYWORDS = [
  "technical training institute in Kot Addu",
  "Al-Muntazir Technical Training & Trade Center",
  "welder course in Kot Addu",
  "multi welder course Pakistan",
  "6GR welder course Pakistan",
  "argon TIG welder course",
  "pipe fitter course Kot Addu",
  "pipe fabricator course Pakistan",
  "industrial electrician course Kot Addu",
  "building electrician course",
  "plumber course Kot Addu",
  "technical courses after matric Pakistan",
  "trade test center Kot Addu",
  "welding institute Multan Muzaffargarh DG Khan Layyah",
  "QR verified trade certificate Pakistan",
  "Govt Licence H.213918-6",
  "Trade Mark 909294",
];

export function buildOrganizationSchema(settings: InstituteSettings) {
  const socials = settings.social_links || {};
  const sameAs = [
    socials.facebook || "https://facebook.com/almuntazirttc",
    socials.instagram || "https://instagram.com/almuntazirttc",
    socials.youtube || "https://youtube.com/@almuntazirttc",
    socials.tiktok || "https://tiktok.com/@almuntazirttc",
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: settings.name || INSTITUTE.fullNameWithCity,
    alternateName: "Al-Muntazir TTC Kot Addu",
    url: SITE_URL,
    logo: `${SITE_URL}/images/seo-logo.png`,
    image: `${SITE_URL}/images/seo-logo.png`,
    description: PAGE_SEO.home.description,
    founder: {
      "@type": "Person",
      name: settings.owner || INSTITUTE.owner,
    },
    email: settings.email || "almuntazir7212@gmail.com",
    telephone: [
      settings.landline || "+92 66 2240999",
      settings.whatsapp1 || "+92 314 4037212",
      settings.whatsapp2 || "+92 333 4060028",
    ].filter(Boolean),
    address: {
      "@type": "PostalAddress",
      streetAddress:
        settings.address ||
        "Pull 88 Road, Near Benazir Income Support Office, Building Old Nadra Office",
      addressLocality: "Kot Addu",
      addressRegion: "Punjab",
      postalCode: "34050",
      addressCountry: "PK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.4540473,
      longitude: 70.9738084,
    },
    hasMap:
      settings.map_url ||
      "https://www.google.com/maps/place/Al-Muntazir+Technical+Training+Centre/@30.4540473,70.9738084,17z/data=!3m1!4b1!4m6!3m5!1s0x6062445b24c2351f:0xb26bc59a4a8dd476!8m2!3d30.4540473!4d70.9738084!16s%2Fg%2F11yz6g751b",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    areaServed: [
      "Kot Addu",
      "Muzaffargarh",
      "Layyah",
      "Dera Ghazi Khan",
      "Multan",
      "Taunsa Sharif",
      "Sanawan",
      "Chowk Sarwar Shaheed",
      "Bahawalpur",
      "Rahim Yar Khan",
      "Rajanpur",
      "Punjab",
      "Pakistan",
    ],
    identifier: [
      {
        "@type": "PropertyValue",
        name: "Government Licence No",
        value: settings.licence_no || INSTITUTE.licenceNo,
      },
      {
        "@type": "PropertyValue",
        name: "Trade Mark No",
        value: settings.trademark_no || INSTITUTE.tradeMarkNo,
      },
    ],
    sameAs,
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Al-Muntazir Technical Training & Trade Center",
    alternateName: ["Al-Muntazir TTC", "Al-Muntazir TTC Kot Addu"],
    inLanguage: "en",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildCoursesSchema(courses: Course[]) {
  if (!courses || courses.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Certified Technical Training Courses in Kot Addu",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: courses.length,
    itemListElement: courses.map((course, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Course",
        name: course.course_name,
        description:
          course.short_description ||
          `${course.course_name} practical technical training course (${course.duration}) at Al-Muntazir Technical Training & Trade Center, Kot Addu.`,
        url: `${SITE_URL}/courses#${course.id}`,
        timeRequired: course.duration,
        provider: {
          "@type": "EducationalOrganization",
          name: INSTITUTE.fullNameWithCity,
          sameAs: SITE_URL,
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "onsite",
          location: {
            "@type": "Place",
            name: INSTITUTE.fullNameWithCity,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Kot Addu",
              addressRegion: "Punjab",
              addressCountry: "PK",
            },
          },
        },
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildWebPageSchema({
  type = "WebPage",
  name,
  description,
  path,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url: `${SITE_URL}${path}`,
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}
