"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  Search,
  Award,
  CheckCircle2,
  FileCheck,
  Building2,
  Phone,
  MessageCircle,
  HelpCircle,
  ArrowRight,
} from "lucide-react";
import { useInstitute } from "@/components/InstituteContext";
import { formatTelHref } from "@/lib/utils";

export default function VerifyClient() {
  const router = useRouter();
  const { instituteName, licenceNo, trademarkNo, landline, whatsapp1 } =
    useInstitute();

  const [certId, setCertId] = useState("");
  const [error, setError] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = certId.trim().toUpperCase();
    if (!clean) {
      setError("Please enter a valid certificate reference number.");
      return;
    }
    setError("");
    router.push(`/verify/${encodeURIComponent(clean)}`);
  };

  const handleQuickSample = (sampleId: string) => {
    router.push(`/verify/${sampleId}`);
  };

  const cleanWhatsApp = whatsapp1 ? whatsapp1.replace(/[^0-9]/g, "") : "923144037212";

  return (
    <div className="w-full min-h-screen bg-slate-50 flex flex-col">
      {/* Top Banner / Hero */}
      <section className="bg-navy-900 text-white py-12 sm:py-16 relative overflow-hidden border-b border-navy-800">
        <div className="absolute inset-0 bg-radial-vignette opacity-20 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-800/80 border border-gold-brand/30 text-gold-brand text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-gold-brand" />
            <span>Official Credential Registry</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading tracking-tight text-white mb-4">
            Certificate Verification Portal
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-medium">
            Verify the authenticity and graduation status of technical trade certificates issued by{" "}
            <span className="text-white font-semibold">{instituteName}</span>.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-300">
            {licenceNo && (
              <span className="flex items-center gap-1.5 bg-navy-800/60 px-3 py-1 rounded-lg border border-navy-700">
                <Building2 className="w-3.5 h-3.5 text-gold-brand" />
                Licence: <strong className="text-white">{licenceNo}</strong>
              </span>
            )}
            {trademarkNo && (
              <span className="flex items-center gap-1.5 bg-navy-800/60 px-3 py-1 rounded-lg border border-navy-700">
                <Award className="w-3.5 h-3.5 text-gold-brand" />
                Trade Mark: <strong className="text-white">{trademarkNo}</strong>
              </span>
            )}
            <span className="flex items-center gap-1.5 bg-navy-800/60 px-3 py-1 rounded-lg border border-navy-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>QR Code Tamper-Proof</span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-12 sm:py-16 flex-1">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Lookup Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gold-300 via-gold-brand to-gold-600" />

            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-navy-50 border border-navy-100 text-navy-900 flex items-center justify-center mx-auto mb-4 shadow-sm">
                <FileCheck className="w-8 h-8 text-navy-900" />
              </div>
              <h2 className="text-xl sm:text-2xl font-black font-heading text-navy-900">
                Enter Certificate Reference ID
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Found printed on the top-right header or QR scan of the official certificate.
              </p>
            </div>

            <form onSubmit={handleSearch} className="space-y-4 max-w-lg mx-auto">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={certId}
                  onChange={(e) => {
                    setCertId(e.target.value.toUpperCase());
                    if (error) setError("");
                  }}
                  placeholder="e.g. AMT-2026-0001"
                  className="w-full pl-12 pr-4 py-3.5 text-base sm:text-lg font-bold tracking-wider text-navy-900 rounded-xl border-2 border-slate-200 focus:border-gold-brand focus:ring-4 focus:ring-gold-brand/10 outline-none uppercase placeholder:normal-case placeholder:font-normal placeholder:text-slate-400 transition"
                />
              </div>

              {error && (
                <p className="text-xs font-semibold text-rose-600 pl-1">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-xl gold-gradient-btn flex items-center justify-center gap-2 text-sm sm:text-base font-extrabold uppercase tracking-wide shadow-md transition active:scale-[0.98]"
              >
                <ShieldCheck className="w-5 h-5 text-navy-950" />
                <span>Verify Credential Now</span>
              </button>
            </form>

            {/* Quick Sample Links */}
            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Try Pre-loaded Verified Samples:
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickSample("AMT-2026-0001")}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-gold-50 text-slate-700 hover:text-navy-950 border border-slate-200 hover:border-gold-brand/40 text-xs font-bold transition"
                >
                  <span>Sample: AMT-2026-0001</span>
                  <ArrowRight className="w-3 h-3 text-gold-brand" />
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickSample("AMT-2026-0002")}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-gold-50 text-slate-700 hover:text-navy-950 border border-slate-200 hover:border-gold-brand/40 text-xs font-bold transition"
                >
                  <span>Sample: AMT-2026-0002</span>
                  <ArrowRight className="w-3 h-3 text-gold-brand" />
                </button>
              </div>
            </div>
          </div>

          {/* Verification Information & Trust Points */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-center">
              <div className="w-10 h-10 rounded-xl bg-gold-50 text-gold-brand flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-navy-900 text-sm mb-1">
                Instant Verification
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Direct lookup against our secure institute registry confirming student and course details.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-center">
              <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy-800 flex items-center justify-center mx-auto mb-3">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-navy-900 text-sm mb-1">
                Employer Trusted
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Recognized credentials for domestic industrial plants and GCC recruitment agencies.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-center">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-navy-900 text-sm mb-1">
                Physical Signatures
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Every digital record mirrors the physical paper certificate with authentic stamp and signatories.
              </p>
            </div>
          </div>

          {/* Need Assistance Desk */}
          <div className="mt-8 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy-900 flex items-center justify-center shrink-0">
                <HelpCircle className="w-5 h-5 text-gold-brand" />
              </div>
              <div>
                <h4 className="font-extrabold text-navy-900 text-sm">
                  Manual Document Attestation
                </h4>
                <p className="text-xs text-slate-500">
                  For embassy verification or older physical archives, contact our admissions desk.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {landline && (
                <a
                  href={formatTelHref(landline)}
                  className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-navy-900 text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{landline}</span>
                </a>
              )}
              {whatsapp1 && (
                <a
                  href={`https://wa.me/${cleanWhatsApp}?text=Assalam-o-Alaikum,%20I%20need%20certificate%20verification%20assistance.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow transition"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Desk</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
