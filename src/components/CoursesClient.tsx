"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Clock,
  MessageCircle,
  FileText,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { useAdmissionModal } from "@/components/AdmissionContext";
import { useInstitute } from "@/components/InstituteContext";
import { getCourseTradePhoto } from "@/data/trade-photos";
import { getWhatsAppUrl, buildCourseInquiryMessage } from "@/lib/utils";

export default function CoursesClient() {
  const { openModal } = useAdmissionModal();
  const { courses, whatsapp1, licenceNo, trademarkNo, instituteName, isLoading } =
    useInstitute();
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);

  const toggleExpand = (courseId: string) => {
    setExpandedCourse(expandedCourse === courseId ? null : courseId);
  };

  const cleanWhatsApp = whatsapp1 ? whatsapp1.replace(/[^0-9]/g, "") : undefined;

  return (
    <div className="w-full bg-white">
      {/* Page Header (Navy + Gold) */}
      <section className="bg-navy-950 text-white py-14 sm:py-20 border-b-2 border-gold-brand relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 opacity-95" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold-brand/40 text-gold-light text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>Comprehensive Trade Curriculum</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
            Certified Technical Courses
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mt-3 leading-relaxed">
            Technical vocational trade training at {instituteName}. Every program combines rigorous workshop practice with official QR-verified credentials.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm animate-pulse flex flex-col justify-between"
                >
                  <div>
                    <div className="w-full h-52 sm:h-56 bg-slate-200" />
                    <div className="p-5 space-y-3">
                      <div className="h-6 bg-slate-200 rounded w-3/4" />
                      <div className="h-4 bg-slate-100 rounded w-full" />
                      <div className="h-4 bg-slate-100 rounded w-2/3" />
                    </div>
                  </div>
                  <div className="p-5 pt-0 space-y-2">
                    <div className="h-10 bg-slate-100 rounded-xl" />
                    <div className="h-9 bg-slate-50 rounded-xl" />
                  </div>
                </div>
              ))}
            </div>
          ) : courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {courses.map((course) => {
                const isExpanded = expandedCourse === course.id;
                const photoSrc = getCourseTradePhoto(
                  course.course_name,
                  course.photo_url
                );
                const whatsappUrl = getWhatsAppUrl(
                  buildCourseInquiryMessage(course.course_name),
                  cleanWhatsApp
                );

                return (
                  <div
                    id={course.id}
                    key={course.id}
                    className="course-card-3d gold-border-card rounded-2xl overflow-hidden flex flex-col justify-between group scroll-mt-24 border border-slate-200"
                  >
                    <div>
                      {/* HD 3D Photo Container with Ken Burns Hover Effect */}
                      <div className="relative w-full h-52 sm:h-56 overflow-hidden bg-navy-950">
                        <Image
                          src={photoSrc}
                          alt={`${course.course_name} training course in Kot Addu — Al-Muntazir Technical Training & Trade Center`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover ken-burns-zoom opacity-90 group-hover:opacity-100 transition-opacity"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />

                        {/* Top Meta Chips */}
                        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 z-10">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-950/90 text-gold text-xs font-extrabold uppercase tracking-wider backdrop-blur-sm border border-gold-brand/40 shadow-sm">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{course.duration}</span>
                          </span>
                          {course.badge && (
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-black bg-gold-gradient text-navy-950 shadow-md">
                              {course.badge}
                            </span>
                          )}
                        </div>

                        {/* Course Name overlay on photo */}
                        <div className="absolute bottom-3 inset-x-3 z-10">
                          <h2 className="text-xl sm:text-2xl font-black font-heading text-white tracking-tight drop-shadow-md">
                            {course.course_name}
                          </h2>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 sm:p-6">
                        {/* Description */}
                        {course.short_description && (
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                            {course.short_description}
                          </p>
                        )}

                        {/* Verified Subjects Accordion */}
                        {course.subjects && course.subjects.length > 0 && (
                          <div className="border border-slate-200 rounded-xl overflow-hidden bg-white mb-4">
                            <button
                              onClick={() => toggleExpand(course.id)}
                              className="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 bg-slate-50 hover:bg-slate-100/80 transition text-xs font-bold text-navy-900"
                            >
                              <span className="flex items-center gap-1.5">
                                <BookOpen className="w-3.5 h-3.5 text-gold-brand" />
                                <span>Curriculum &amp; Subjects ({course.subjects.length})</span>
                              </span>
                              {isExpanded ? (
                                <ChevronUp className="w-4 h-4 text-slate-500" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-slate-500" />
                              )}
                            </button>

                            {isExpanded && (
                              <div className="p-3 bg-white border-t border-slate-100">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-56 overflow-y-auto pr-1">
                                  {course.subjects.map((subj, idx) => (
                                    <div
                                      key={idx}
                                      className="flex items-start gap-1.5 text-[11px] text-slate-600 leading-snug"
                                    >
                                      <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                                      <span>{subj}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions: Apply on WhatsApp + Online Form Modal */}
                    <div className="p-5 sm:p-6 pt-0 space-y-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-4 rounded-xl bg-brandGreen hover:bg-brandGreen-hover text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide flex items-center justify-center gap-2 shadow-sm transition active:scale-95"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Apply on WhatsApp</span>
                      </a>

                      <button
                        onClick={() => openModal(course.course_name)}
                        className="w-full py-2 px-4 rounded-xl bg-navy-50 hover:bg-navy-100 text-navy-900 text-xs font-bold transition flex items-center justify-center gap-2"
                      >
                        <FileText className="w-3.5 h-3.5 text-gold-brand" />
                        <span>Fill Online Admission Form</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-10 border border-slate-200 text-center max-w-lg mx-auto shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-full bg-gold/15 text-gold-brand flex items-center justify-center mx-auto">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black font-heading text-navy-900">
                No Courses Available Yet
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Our course catalog is currently being updated live from the administration system. Please contact admissions directly for upcoming batch schedules.
              </p>
              <button
                onClick={() => openModal()}
                className="py-2.5 px-5 rounded-xl gold-gradient-btn text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 shadow-sm"
              >
                <span>Contact Admissions</span>
              </button>
            </div>
          )}

          {/* Bottom Trust Banner */}
          <div className="mt-16 bg-navy-900 text-white rounded-2xl p-8 sm:p-10 border border-gold-brand/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-xl text-center md:text-left">
              <span className="text-xs uppercase font-extrabold tracking-wider text-gold flex items-center justify-center md:justify-start gap-2 mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Certified Verification Guarantee</span>
              </span>
              <h3 className="text-xl sm:text-2xl font-black font-heading text-white">
                Every trade awards a QR-verified certificate.
              </h3>
              {(licenceNo || trademarkNo) && (
                <p className="text-xs sm:text-sm text-slate-300 mt-2">
                  {licenceNo && `Authorized under Government Licence No. ${licenceNo}. `}
                  {trademarkNo && `Registered Trade Mark No. ${trademarkNo}.`}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => openModal()}
                className="py-3 px-6 rounded-xl gold-gradient-btn text-xs sm:text-sm font-extrabold uppercase tracking-wide shadow-md active:scale-95"
              >
                Start Your Admission
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
