"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Award,
  Sparkles,
  ArrowRight,
  MessageCircle,
  FileText,
  Wrench,
  QrCode,
  CheckCircle2,
  Clock,
  Briefcase,
  Globe,
  ChevronDown,
  ChevronUp,
  Video,
} from "lucide-react";
import { useAdmissionModal } from "@/components/AdmissionContext";
import { useInstitute } from "@/components/InstituteContext";
import { getCourseTradePhoto } from "@/data/trade-photos";
import ImageLightbox from "@/components/ImageLightbox";
import { getWhatsAppUrl } from "@/lib/utils";

interface SelectedImageState {
  imageUrl: string;
  title: string;
  description: string;
}

export default function HomeClient() {
  const { openModal } = useAdmissionModal();
  const {
    instituteName,
    licenceNo,
    trademarkNo,
    address,
    landline,
    whatsapp1,
    heroHeadline,
    heroSubtext,
    courses,
    gallery,
    stories,
    demands,
    settings,
    isLoading,
  } = useInstitute();

  const [selectedImage, setSelectedImage] = useState<SelectedImageState | null>(
    null
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const cleanWhatsApp = whatsapp1 ? whatsapp1.replace(/[^0-9]/g, "") : undefined;

  // Derive stats dynamically from live active courses
  const statsList = [
    {
      value: courses.length > 0 ? String(courses.length) : "12",
      label: "Technical Trades",
      highlight: "Market-Aligned Programs",
    },
    {
      value: "2–5",
      label: "Months Duration",
      highlight: "Intensive Workshop Hours",
    },
    {
      value: "100%",
      label: "Practical Training",
      highlight: "Real Machinery & Tools",
    },
    {
      value: "100%",
      label: "QR-Verified",
      highlight: "Online Certificate Check",
    },
  ];

  const activeFaqs = settings?.faqs || [];

  return (
    <div className="w-full">
      {/* =========================================================
          SECTION 2: HERO (PREMIUM VIP NAVY + WELDER OVERLAY)
      ========================================================= */}
      <section className="relative bg-navy-950 text-white overflow-hidden pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 border-b-2 border-gold-brand">
        {/* Ambient Dark Navy & Gold Radial Glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 opacity-95" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-navy-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Industrial Welder Sparkle Background Texture */}
        <div
          className="absolute inset-0 opacity-15 mix-blend-overlay bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(#e3b93e 1px, transparent 1px), radial-gradient(#0B2C4D 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            backgroundPosition: "0 0, 16px 16px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            {/* Gold Kicker: Strictly visible, never clipped under header */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold-brand/40 text-gold-light text-xs font-black tracking-widest uppercase mb-5 shadow-sm animate-fadeIn">
              <Sparkles className="w-3.5 h-3.5 text-gold animate-spin-slow" />
              <span>ADMISSIONS OPEN • KOT ADDU</span>
              {licenceNo && (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span className="text-[10px] text-slate-300 font-semibold hidden xs:inline">
                    Licence #{licenceNo}
                  </span>
                </>
              )}
            </div>

            {/* Big White Bold Heading (Archivo 800-900) */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white leading-[1.12] mb-5">
              {heroHeadline}
            </h1>

            {/* Subtext */}
            <p className="text-sm sm:text-lg text-slate-200 font-medium leading-relaxed max-w-2xl mx-auto mb-8">
              {heroSubtext}
            </p>

            {/* Hero Buttons: Compact, side-by-side, mobile-optimized */}
            <div className="flex flex-row items-center justify-center gap-2.5 sm:gap-4 max-w-md mx-auto">
              {/* Gold "Admission Form" Button */}
              <button
                onClick={() => openModal()}
                className="flex-1 py-2.5 px-3.5 sm:py-3.5 sm:px-6 rounded-xl gold-gradient-btn text-xs sm:text-sm font-extrabold uppercase tracking-wide flex items-center justify-center gap-1.5 sm:gap-2 shadow-lg active:scale-95 whitespace-nowrap"
              >
                <FileText className="w-4 h-4 text-navy-950 shrink-0" />
                <span>Admission Form</span>
              </button>

              {/* Green "Chat on WhatsApp" Button */}
              <a
                href={getWhatsAppUrl(
                  "Hello, I would like to inquire about admissions at Al-Muntazir Technical Training Center.",
                  cleanWhatsApp
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3.5 sm:py-3.5 sm:px-6 rounded-xl bg-brandGreen hover:bg-brandGreen-hover text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide flex items-center justify-center gap-1.5 sm:gap-2 shadow-lg active:scale-95 transition whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-white shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Micro Trust Indicators */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs text-slate-300">
              {licenceNo && (
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-gold" />
                  Government Licensed: {licenceNo}
                </span>
              )}
              {trademarkNo && (
                <span className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-gold" />
                  Trade Mark No: {trademarkNo}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-gold" />
                Online QR Verification
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3: STATS STRIP (WHITE BACKGROUND, NAVY TEXT)
          Mobile rule: All 4 stats visible in a 2x2 grid, nothing hidden
      ========================================================= */}
      <section className="bg-white border-b border-slate-200 py-6 sm:py-8 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 divide-y-0 sm:divide-x sm:divide-slate-200">
            {statsList.map((stat, idx) => (
              <div
                key={idx}
                className={`text-center px-2 py-2 ${
                  idx % 2 === 1 ? "border-l border-slate-200 lg:border-l-0" : ""
                }`}
              >
                <p className="text-2xl sm:text-3xl lg:text-4xl font-black font-heading text-navy-800 tracking-tight">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm font-extrabold text-navy-950 uppercase tracking-wider mt-0.5">
                  {stat.label}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">
                  {stat.highlight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 4: POPULAR COURSES WITH HD 3D PHOTOS & ANIMATIONS
      ========================================================= */}
      <section className="bg-slate-50/70 py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block px-3 py-1 text-[11px] font-black uppercase tracking-widest rounded-full bg-gold/15 text-navy-800 border border-gold-brand/40 mb-2">
              Vocational Trade Catalog
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-heading text-navy-900 tracking-tight">
              Popular Technical Trades
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium">
              Explore our intensive market-aligned trade programs in Kot Addu — ideal short courses after Matric or FSc for students from Kot Addu, Muzaffargarh, Layyah, DG Khan, and Multan. Every course focuses on practical workshop skills.
            </p>
          </div>

          {/* Course Cards Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 p-4 animate-pulse space-y-3"
                >
                  <div className="w-full h-40 bg-slate-200 rounded-xl" />
                  <div className="h-5 bg-slate-200 rounded w-3/4" />
                  <div className="h-3 bg-slate-100 rounded w-full" />
                </div>
              ))}
            </div>
          ) : courses.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
                {courses.map((course) => {
                  const photoSrc = getCourseTradePhoto(
                    course.course_name,
                    course.photo_url
                  );
                  return (
                    <div
                      key={course.id}
                      className="course-card-3d bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
                    >
                      <div>
                        {/* HD 3D Photo with Subtle Ken Burns Zoom */}
                        <div className="relative w-full h-44 overflow-hidden bg-navy-950">
                          <Image
                            src={photoSrc}
                            alt={`${course.course_name} practical training course at Al-Muntazir Technical Training & Trade Center Kot Addu`}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover ken-burns-zoom opacity-90 group-hover:opacity-100 transition-opacity"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/25 to-transparent" />

                          {/* Duration Badge */}
                          <div className="absolute top-2.5 left-2.5 z-10">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-navy-950/90 text-gold border border-gold-brand/40 backdrop-blur-sm">
                              {course.duration}
                            </span>
                          </div>

                          {course.badge && (
                            <div className="absolute top-2.5 right-2.5 z-10">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-gold-gradient text-navy-950 shadow">
                                {course.badge}
                              </span>
                            </div>
                          )}

                          <div className="absolute bottom-2.5 inset-x-3 z-10">
                            <h3 className="text-base font-extrabold font-heading text-white tracking-tight drop-shadow">
                              {course.course_name}
                            </h3>
                          </div>
                        </div>

                        {/* Card Content */}
                        <div className="p-3.5">
                          {course.short_description && (
                            <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                              {course.short_description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="p-3.5 pt-0">
                        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
                          <button
                            onClick={() => openModal(course.course_name)}
                            className="text-[11px] font-bold text-navy-800 hover:text-gold-brand flex items-center gap-1"
                          >
                            <span>Apply</span>
                            <ArrowRight className="w-3 h-3 text-gold-brand" />
                          </button>
                          <a
                            href={getWhatsAppUrl(
                              `Hello, I want to apply for the *${course.course_name}* course.`,
                              cleanWhatsApp
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] font-bold text-brandGreen hover:underline flex items-center gap-1"
                          >
                            <MessageCircle className="w-3 h-3" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-center">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-navy-800 hover:bg-navy-900 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-md transition group"
                >
                  <span>Explore All {courses.length} Courses &amp; Full Syllabi</span>
                  <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center max-w-md mx-auto shadow-sm">
              <p className="text-sm font-bold text-navy-900">
                Courses are being loaded from the database...
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Please check back in a moment or contact our admissions desk.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
          SECTION 5: WHY AL-MUNTAZIR (3 VIP CARDS WITH GOLD TOP BORDER)
      ========================================================= */}
      <section className="bg-white py-14 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 text-[11px] font-black uppercase tracking-widest rounded-full bg-gold/15 text-navy-800 border border-gold-brand/40 mb-2">
              Institution Credibility
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-heading text-navy-900 tracking-tight">
              Why {instituteName}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium">
              We provide recognized credentials and authentic technical expertise that employers rely upon.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Card 1: A Licensed Institute */}
            <div className="gold-border-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-navy-900 text-gold flex items-center justify-center mb-5 shadow-sm">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-black font-heading text-navy-900 mb-2">
                  A Licensed Institute
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Operated legally and transparently with Government{" "}
                  <strong>Licence No. {licenceNo || "H.213918-6"}</strong> and registered{" "}
                  <strong>Trade Mark No. {trademarkNo || "909294"}</strong>. Full institutional integrity and recognized legal standing.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-navy-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Verified Official Center in Kot Addu</span>
              </div>
            </div>

            {/* Card 2: Practical Training */}
            <div className="gold-border-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-navy-900 text-gold flex items-center justify-center mb-5 shadow-sm">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-black font-heading text-navy-900 mb-2">
                  Practical Workshop Training
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Students learn by doing real physical work in our fully-equipped workshop. From high-pressure pipe welding booths to industrial 3-phase switchgear and control wiring benches.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-navy-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Industry Grade Tools &amp; Materials</span>
              </div>
            </div>

            {/* Card 3: QR Certificate */}
            <div className="gold-border-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-navy-900 text-gold flex items-center justify-center mb-5 shadow-sm">
                  <QrCode className="w-6 h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-black font-heading text-navy-900 mb-2">
                  QR-Verified Certificate
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Every certificate carries a secure online QR code. Employers and verification agencies can instantly confirm authenticity and course transcript details directly on our live website.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-navy-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Tamper-proof Digital Verification</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 5B: OVERSEAS DEMANDS / GULF JOBS (SHOWN ONLY WHEN ACTIVE DEMANDS EXIST)
      ========================================================= */}
      {demands.length > 0 && (
        <section id="demands" className="bg-slate-50 py-14 sm:py-20 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block px-3 py-1 text-[11px] font-black uppercase tracking-widest rounded-full bg-gold/15 text-navy-800 border border-gold-brand/40 mb-2">
                Gulf &amp; International Placement Pathways
              </span>
              <h2 className="text-2xl sm:text-4xl font-black font-heading text-navy-900 tracking-tight">
                Current Overseas Demands &amp; Jobs
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium">
                Active Gulf and overseas technical trade job opportunities for qualified skilled tradesmen.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {demands.map((demand) => (
                <div
                  key={demand.id}
                  className="gold-border-card bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy-900 text-gold text-[11px] font-extrabold uppercase tracking-wider">
                        <Globe className="w-3.5 h-3.5" />
                        <span>{demand.country}</span>
                      </span>
                      {demand.vacancies && (
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                          {demand.vacancies} Vacancies
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-black font-heading text-navy-950 mb-1">
                      {demand.title || demand.trade}
                    </h3>
                    {demand.company && (
                      <p className="text-xs font-semibold text-slate-500 mb-2">
                        Employer: {demand.company}
                      </p>
                    )}
                    {demand.description && (
                      <p className="text-xs text-slate-600 leading-relaxed mb-4">
                        {demand.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => openModal(demand.trade || demand.title)}
                      className="text-xs font-bold text-navy-800 hover:text-gold-brand flex items-center gap-1"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-brand" />
                    </button>
                    <a
                      href={getWhatsAppUrl(
                        `Hello, I want to inquire about the overseas demand: *${demand.title || demand.trade}* (${demand.country}).`,
                        cleanWhatsApp
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brandGreen hover:bg-brandGreen-hover text-white text-xs font-bold shadow-sm transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================
          SECTION 6: SUCCESS STORIES (HIDDEN UNTIL REAL CONTENT IS PUBLISHED)
      ========================================================= */}
      {stories.length > 0 && (
        <section id="stories" className="bg-slate-50 py-14 sm:py-20 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block px-3 py-1 text-[11px] font-black uppercase tracking-widest rounded-full bg-gold/15 text-navy-800 border border-gold-brand/40 mb-2">
                Graduate Showcase
              </span>
              <h2 className="text-2xl sm:text-4xl font-black font-heading text-navy-900 tracking-tight">
                Student Success Stories
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium">
                See where our certified graduates have taken their practical technical training into demanding industrial roles.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stories.map((story) => (
                <div
                  key={story.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      {story.photo_url ? (
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gold-brand shrink-0">
                          <Image
                            src={story.photo_url}
                            alt={story.student_name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-navy-900 text-gold font-bold flex items-center justify-center text-sm border-2 border-gold-brand shrink-0">
                          {story.student_name ? story.student_name.slice(0, 2).toUpperCase() : "ST"}
                        </div>
                      )}
                      <div>
                        <h3 className="text-sm font-extrabold font-heading text-navy-950">
                          {story.student_name}
                        </h3>
                        {story.course_name && (
                          <p className="text-[11px] text-gold-brand font-bold">
                            {story.course_name}
                          </p>
                        )}
                      </div>
                    </div>

                    {story.job && (
                      <div className="bg-slate-50 rounded-lg p-2.5 mb-3 border border-slate-100 flex items-start gap-2">
                        <Briefcase className="w-4 h-4 text-navy-700 shrink-0 mt-0.5" />
                        <span className="text-xs font-bold text-navy-900">
                          {story.job}
                        </span>
                      </div>
                    )}

                    {story.story && (
                      <p className="text-xs text-slate-600 leading-relaxed italic mb-3">
                        &ldquo;{story.story}&rdquo;
                      </p>
                    )}

                    {/* Video Player or Embed if video_url is present */}
                    {story.video_url && (
                      <div className="mt-2 mb-3 rounded-xl overflow-hidden bg-black/90 border border-slate-200">
                        {story.video_url.includes("youtube.com") ||
                        story.video_url.includes("youtu.be") ? (
                          <iframe
                            src={
                              story.video_url.includes("watch?v=")
                                ? story.video_url.replace("watch?v=", "embed/")
                                : story.video_url
                            }
                            title={`${story.student_name} Video Clip`}
                            className="w-full aspect-video"
                            allowFullScreen
                          />
                        ) : (
                          <video
                            src={story.video_url}
                            controls
                            playsInline
                            preload="metadata"
                            className="w-full aspect-video object-cover"
                          />
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="text-emerald-700 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified Passout
                    </span>
                    {story.video_url && (
                      <span className="text-gold font-bold flex items-center gap-1 text-[10px]">
                        <Video className="w-3 h-3" /> Video Clip
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================
          SECTION 7: GALLERY PREVIEW (HIDDEN UNTIL REAL CONTENT IS PUBLISHED)
      ========================================================= */}
      {gallery.length > 0 && (
        <section id="gallery" className="bg-white py-14 sm:py-20 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block px-3 py-1 text-[11px] font-black uppercase tracking-widest rounded-full bg-gold/15 text-navy-800 border border-gold-brand/40 mb-2">
                Workshop Environment
              </span>
              <h2 className="text-2xl sm:text-4xl font-black font-heading text-navy-900 tracking-tight">
                Practical Training Workshop Gallery
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium">
                Take an inside look at our active training bays, welding booths, and electrical testing setups in Kot Addu. Click any photo to enlarge.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  onClick={() =>
                    setSelectedImage({
                      imageUrl: item.photo_url,
                      title: item.caption,
                      description: item.category || item.folder || "Workshop Bay",
                    })
                  }
                  className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all border border-slate-200"
                >
                  <Image
                    src={item.photo_url}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                    {(item.category || item.folder) && (
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-gold/20 text-gold-light border border-gold/30 mb-1">
                        {item.category || item.folder}
                      </span>
                    )}
                    <h3 className="text-sm font-extrabold font-heading text-white group-hover:text-gold transition-colors">
                      {item.caption}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================
          SECTION 8: ADMISSION PROCESS (4 STEPS)
      ========================================================= */}
      <section id="admission-process" className="bg-slate-50 py-14 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 text-[11px] font-black uppercase tracking-widest rounded-full bg-gold/15 text-navy-800 border border-gold-brand/40 mb-2">
              Simple 4-Step Process
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-heading text-navy-900 tracking-tight">
              How to Secure Admission
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium">
              Join the next upcoming training batch with our straightforward registration procedure.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 relative shadow-sm hover:shadow-md transition">
              <div className="w-10 h-10 rounded-full bg-navy-900 text-gold font-extrabold flex items-center justify-center text-base mb-4 border border-gold-brand">
                1
              </div>
              <h3 className="text-base font-extrabold font-heading text-navy-900 mb-1.5">
                Get in Touch
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Call our landline desk{landline ? ` (${landline})` : ""} or message us on WhatsApp{whatsapp1 ? ` (${whatsapp1})` : ""} to inquire about upcoming batch seats.
              </p>
              <a
                href={getWhatsAppUrl(
                  "Hello, I want to inquire about upcoming batch admissions.",
                  cleanWhatsApp
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-brandGreen hover:underline inline-flex items-center gap-1"
              >
                <span>Message on WhatsApp</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 relative shadow-sm hover:shadow-md transition">
              <div className="w-10 h-10 rounded-full bg-navy-900 text-gold font-extrabold flex items-center justify-center text-base mb-4 border border-gold-brand">
                2
              </div>
              <h3 className="text-base font-extrabold font-heading text-navy-900 mb-1.5">
                Submit Documents
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Bring or submit a copy of your National CNIC / B-Form along with passport-sized photographs to the campus office.
              </p>
              <span className="text-[11px] font-semibold text-slate-500">
                Prerequisites verified on visit
              </span>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-2xl p-6 border-2 border-gold-brand/80 relative shadow-md hover:shadow-xl transition bg-gold-surface/30">
              <div className="w-10 h-10 rounded-full bg-gold-gradient text-navy-950 font-extrabold flex items-center justify-center text-base mb-4 shadow-sm">
                3
              </div>
              <h3 className="text-base font-extrabold font-heading text-navy-900 mb-1.5">
                Fill the Form
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Complete the admission form online right now or in person at our registration desk.
              </p>
              <button
                onClick={() => openModal()}
                className="w-full py-2 px-3 rounded-lg gold-gradient-btn text-xs font-extrabold uppercase tracking-wide flex items-center justify-center gap-1.5"
              >
                <span>Fill Online Form Now</span>
                <ArrowRight className="w-3 h-3 text-navy-950" />
              </button>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 relative shadow-sm hover:shadow-md transition">
              <div className="w-10 h-10 rounded-full bg-navy-900 text-gold font-extrabold flex items-center justify-center text-base mb-4 border border-gold-brand">
                4
              </div>
              <h3 className="text-base font-extrabold font-heading text-navy-900 mb-1.5">
                Classes Begin
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Receive your student roll number and commence direct hands-on workshop training under senior instructors.
              </p>
              <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Practical Training Starts
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 9: FAQ PREVIEW (FROM SUPABASE SETTINGS)
      ========================================================= */}
      <section id="faq" className="bg-white py-14 sm:py-20 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block px-3 py-1 text-[11px] font-black uppercase tracking-widest rounded-full bg-gold/15 text-navy-800 border border-gold-brand/40 mb-2">
              Helpful Information
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-heading text-navy-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium">
              Common questions answered clearly. For specific batch schedules, contact our admissions desk.
            </p>
          </div>

          {activeFaqs.length > 0 ? (
            <div className="space-y-3">
              {activeFaqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className="rounded-xl border border-slate-200 overflow-hidden transition-all bg-white"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition"
                    >
                      <span className="text-sm sm:text-base font-extrabold font-heading text-navy-900">
                        {faq.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-gold-brand shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 text-center max-w-md mx-auto shadow-sm">
              <p className="text-sm font-bold text-navy-900">
                No FAQs available at this time.
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Have questions? Contact our admissions desk directly via WhatsApp or phone call.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
          SECTION 10: CONTACT STRIP + ACTION CALLOUT
      ========================================================= */}
      <section className="bg-navy-900 text-white py-12 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 p-6 sm:p-10 rounded-2xl border border-gold-brand/50 shadow-xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-wider mb-2">
                <Clock className="w-4 h-4" />
                <span>Visit Campus Today</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black font-heading text-white">
                Ready to Master an Industrial Technical Skill?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                Campus: {address || "88 Road, Near Benazir Income Support Office, Building Old Nadra Office, Kot Addu"}.
                {landline && ` Call ${landline}`} or message on WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => openModal()}
                className="py-3 px-5 rounded-xl gold-gradient-btn text-xs sm:text-sm font-extrabold uppercase tracking-wide shadow-md active:scale-95"
              >
                Apply for Admission
              </button>
              <Link
                href="/contact"
                className="py-3 px-5 rounded-xl bg-navy-800 hover:bg-navy-700 text-white text-xs sm:text-sm font-bold border border-white/20 transition active:scale-95"
              >
                View Campus &amp; Map
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Lightbox for Gallery */}
      {selectedImage && (
        <ImageLightbox
          isOpen={!!selectedImage}
          imageUrl={selectedImage.imageUrl}
          title={selectedImage.title}
          description={selectedImage.description}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  );
}
