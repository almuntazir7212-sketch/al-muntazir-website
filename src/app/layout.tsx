import type { Metadata, Viewport } from "next";
import { Archivo, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import AdmissionModal from "@/components/AdmissionModal";
import { AdmissionProvider } from "@/components/AdmissionContext";
import { InstituteProvider } from "@/components/InstituteContext";
import JsonLd from "@/components/JsonLd";
import { INSTITUTE } from "@/data/institute";
import { DataService } from "@/lib/data-service";
import {
  CORE_SEO_KEYWORDS,
  PAGE_SEO,
  SITE_URL,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B2C4D",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: PAGE_SEO.home.title,
    template: "%s | Al-Muntazir Technical Training & Trade Center",
  },
  description: PAGE_SEO.home.description,
  keywords: CORE_SEO_KEYWORDS,
  authors: [{ name: INSTITUTE.owner }],
  creator: INSTITUTE.fullNameWithCity,
  publisher: INSTITUTE.fullNameWithCity,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: INSTITUTE.fullNameWithCity,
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/favicon.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, courses, gallery, stories] = await Promise.all([
    DataService.getInstituteSettings(),
    DataService.getCourses(),
    DataService.getGalleryPhotos(),
    DataService.getSuccessStories(),
  ]);
  const demands = await DataService.getDemands(settings.demands);

  const initialData = { settings, courses, gallery, stories, demands };

  return (
    <html lang="en" className={`${archivo.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased selection:bg-gold-light selection:text-navy-950">
        <JsonLd data={buildOrganizationSchema(settings)} />
        <JsonLd data={buildWebSiteSchema()} />
        <InstituteProvider initialData={initialData}>
          <AdmissionProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingWhatsApp />
            <AdmissionModal />
          </AdmissionProvider>
        </InstituteProvider>
      </body>
    </html>
  );
}
