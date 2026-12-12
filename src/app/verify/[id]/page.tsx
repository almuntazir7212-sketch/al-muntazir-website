import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Award,
  Calendar,
  Clock,
  User,
  GraduationCap,
  Phone,
  MessageCircle,
  FileCheck,
} from "lucide-react";
import { supabase, CertificateRecord } from "@/lib/supabase";
import { DataService } from "@/lib/data-service";
import CertificateRenderer from "@/components/CertificateRenderer";
import VerifyLiveSync from "@/components/VerifyLiveSync";
import { formatCNIC, formatTelHref } from "@/lib/utils";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const certId = decodeURIComponent(id);
  return {
    title: `Verify Certificate ${certId}`,
    description: `Official digital verification of technical training certificate ${certId} issued by Al-Muntazir Technical Training & Trade Center Kot Addu.`,
    robots: {
      index: false, // Per guide, verification pages are excluded from search engine index
      follow: false,
    },
  };
}

async function getCertificate(id: string): Promise<CertificateRecord | null> {
  const cleanId = decodeURIComponent(id).trim();
  if (!cleanId || !supabase) return null;

  const lookupId = /^\d+$/.test(cleanId)
    ? `AMT-2026-${cleanId.padStart(4, "0")}`
    : cleanId;

  try {
    const isUuid =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        lookupId
      );

    let query = supabase.from("certificates").select("*");
    if (isUuid) {
      query = query.or(`id.eq.${lookupId},certificate_id.eq.${lookupId}`);
    } else {
      query = query.eq("certificate_id", lookupId);
    }

    const { data, error } = await query.maybeSingle();

    if (error || !data) {
      if (error) console.error("Error fetching certificate:", error);
      return null;
    }

    return {
      id: data.id,
      certificate_id: data.certificate_id,
      student_id: data.student_id || "",
      issue_date: data.issue_date || "",
      status: (data.status as "active" | "revoked") || "active",
      left_signatory_name: data.left_signatory_name || "TALHA HUSSAIN",
      left_signatory_title: data.left_signatory_title || "Workshop Incharge",
      left_signature_url:
        data.left_signature_url || "/images/signature_talha.png",
      right_signatory_name: data.right_signatory_name || "IMDAD HUSSAIN",
      right_signatory_title: data.right_signatory_title || "Project Incharge",
      right_signature_url:
        data.right_signature_url || "/images/signature_imdad.png",
      stamp_url: data.stamp_url || "/images/stamp.png",
      subjects: Array.isArray(data.subjects) ? data.subjects : [],
      student_name: data.student_name || "",
      father_name: data.father_name || "",
      cnic: data.cnic || "",
      course_name: data.course_name || "",
      duration: data.duration || "",
      marks: data.marks ? String(data.marks) : "",
      marks_percentage: data.marks ? Number(data.marks) : undefined,
      grade: data.grade || "",
      held_from: data.held_from || "",
      held_to: data.held_to || data.issue_date || "",
      created_at: data.created_at || "",
    };
  } catch (err) {
    console.error("Failed to query certificate from Supabase:", err);
    return null;
  }
}

export default async function VerifyPage({ params }: Props) {
  const { id } = await params;
  const certId = decodeURIComponent(id);
  const [cert, settings] = await Promise.all([
    getCertificate(certId),
    DataService.getInstituteSettings(),
  ]);

  const instituteName = settings?.name || "Al-Muntazir Technical Training & Trade Center";
  const licenceNo = settings?.licence_no || "H.213918-6";
  const trademarkNo = settings?.trademark_no || "909294";
  const phone = settings?.landline || "+92 66 2240999";
  const whatsapp1 = settings?.whatsapp1 || "+92 314 4037212";
  const cleanWhatsApp = whatsapp1.replace(/[^0-9]/g, "");

  // If certificate not found or revoked
  if (!cert || cert.status === "revoked") {
    return (
      <div className="w-full bg-slate-50 py-16 sm:py-24">
        <VerifyLiveSync certId={certId} />
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-rose-300 shadow-xl text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto shadow-inner">
              <XCircle className="w-12 h-12" />
            </div>

            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-black uppercase tracking-wider mb-2">
                Verification Failed
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-heading text-navy-950">
                Certificate Not Found / Not Verified
              </h1>
              <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
                No active certificate matching reference{" "}
                <code className="px-2 py-0.5 rounded bg-slate-100 font-bold text-rose-700">
                  {certId}
                </code>{" "}
                was found in the official registry of {instituteName}.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-2 text-left">
              <p className="font-bold text-navy-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-gold-brand" />
                Need Official Manual Verification?
              </p>
              <p>
                If this certificate was recently issued or you believe this is an error, please contact our administrative desk directly with the original physical document.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                {phone && (
                  <a
                    href={formatTelHref(phone)}
                    className="font-bold text-navy-900 hover:text-gold-brand flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-navy-700" />
                    <span>{phone}</span>
                  </a>
                )}
                {whatsapp1 && (
                  <a
                    href={`https://wa.me/${cleanWhatsApp}?text=Inquiring%20about%20certificate%20verification%20ID:%20${encodeURIComponent(
                      certId
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-brandGreen hover:underline flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Desk: {whatsapp1}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/"
                className="inline-block px-6 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-navy-800 transition"
              >
                Return to Institute Homepage
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Certificate Verified Live
  return (
    <div className="w-full bg-slate-50 py-10 sm:py-16">
      <VerifyLiveSync certId={certId} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Verification Status Header Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-slate-100">
            {/* Institute Identity */}
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-gold-brand bg-white shrink-0 shadow-md">
                <Image
                  src="/images/logo.png"
                  alt="Al-Muntazir Official Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-gold-brand block">
                  Official Verification Portal
                </span>
                <h1 className="text-xl sm:text-2xl font-black font-heading text-navy-900 leading-tight">
                  {instituteName}
                </h1>
                <p className="text-xs text-slate-500">Kot Addu, Punjab, Pakistan</p>
              </div>
            </div>

            {/* Verified Badge */}
            <div className="shrink-0 flex items-center gap-3 bg-emerald-50 border-2 border-emerald-500/40 px-5 py-3 rounded-2xl shadow-sm">
              <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase font-extrabold text-emerald-800 tracking-wider">
                  Authentic Record
                </p>
                <p className="text-base sm:text-lg font-black font-heading text-emerald-900">
                  ✓ VERIFIED
                </p>
              </div>
            </div>
          </div>

          {/* Student & Course Details Grid */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Student Name */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                <User className="w-3.5 h-3.5 text-navy-800" />
                <span>Student Name</span>
              </div>
              <p className="text-sm sm:text-base font-extrabold text-navy-950">
                {cert.student_name || "—"}
              </p>
            </div>

            {/* Father Name */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                <User className="w-3.5 h-3.5 text-navy-800" />
                <span>Father&apos;s Name</span>
              </div>
              <p className="text-sm sm:text-base font-extrabold text-navy-950">
                {cert.father_name || "—"}
              </p>
            </div>

            {/* CNIC */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                <FileCheck className="w-3.5 h-3.5 text-navy-800" />
                <span>CNIC Number</span>
              </div>
              <p className="text-sm sm:text-base font-extrabold text-navy-950">
                {formatCNIC(cert.cnic) || "—"}
              </p>
            </div>

            {/* Course Name */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                <GraduationCap className="w-3.5 h-3.5 text-navy-800" />
                <span>Certified Trade</span>
              </div>
              <p className="text-sm sm:text-base font-extrabold text-navy-950">
                {cert.course_name || "—"}
              </p>
            </div>

            {/* Duration */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                <Clock className="w-3.5 h-3.5 text-navy-800" />
                <span>Course Duration</span>
              </div>
              <p className="text-sm sm:text-base font-extrabold text-navy-950">
                {cert.duration || "—"}
              </p>
            </div>

            {/* Training Period */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                <Calendar className="w-3.5 h-3.5 text-navy-800" />
                <span>Training Period</span>
              </div>
              <p className="text-sm sm:text-base font-extrabold text-navy-950">
                {cert.held_from && cert.held_to
                  ? `${cert.held_from} to ${cert.held_to}`
                  : cert.held_from || cert.held_to || "—"}
              </p>
            </div>

            {/* Marks & Grade */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                <Award className="w-3.5 h-3.5 text-navy-800" />
                <span>Marks &amp; Grade</span>
              </div>
              <p className="text-sm sm:text-base font-extrabold text-navy-950">
                {cert.marks_percentage || cert.marks
                  ? `${cert.marks_percentage || cert.marks}% (Grade ${cert.grade || "A"})`
                  : cert.grade
                  ? `Grade ${cert.grade}`
                  : "—"}
              </p>
            </div>

            {/* Issue Date */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                <Calendar className="w-3.5 h-3.5 text-navy-800" />
                <span>Issue Date</span>
              </div>
              <p className="text-sm sm:text-base font-extrabold text-navy-950">
                {cert.issue_date || "—"}
              </p>
            </div>

            {/* Certificate ID */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                <FileCheck className="w-3.5 h-3.5 text-navy-800" />
                <span>Certificate ID</span>
              </div>
              <p className="text-sm sm:text-base font-mono font-black text-navy-900">
                {cert.certificate_id}
              </p>
            </div>
          </div>

          {/* Privacy Note */}
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between text-[11px] text-slate-500 gap-2">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Direct registry record verification under Government Licence #{licenceNo}.
            </span>
            <span className="text-slate-400">Trade Mark No. {trademarkNo}</span>
          </div>
        </div>

        {/* On-Demand High-Resolution Certificate Visualizer */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md">
          <div className="mb-4">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gold-brand">
              <Award className="w-4 h-4" />
              <span>Official Certificate Render</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-heading text-navy-900 mt-1">
              On-Demand Certified Image (A4 Landscape)
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              This certificate image is generated on the fly directly from the stored database record, matching the exact double-border gold &amp; navy V13 certificate standard.
            </p>
          </div>

          <CertificateRenderer certificate={cert} />
        </div>
      </div>
    </div>
  );
}
