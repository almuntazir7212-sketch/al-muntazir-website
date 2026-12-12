"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Award, CheckCircle, ExternalLink } from "lucide-react";
import { useInstitute } from "@/components/InstituteContext";
import { formatTelHref } from "@/lib/utils";

export default function Footer() {
  const {
    instituteName,
    ownerName,
    licenceNo,
    trademarkNo,
    address,
    landline,
    whatsapp1,
    whatsapp2,
    email,
    footerText,
    courses,
    gallery,
    stories,
    demands,
    settings,
    isLoading,
  } = useInstitute();

  const socialLinks = settings?.social_links || {};

  return (
    <footer className="bg-navy-950 text-slate-300 border-t-2 border-gold-brand">
      {/* Top Banner with Trust Highlights */}
      <div className="bg-navy-900 border-b border-navy-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold-brand flex items-center justify-center text-gold shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase font-extrabold tracking-wider text-gold">Government Licensed</p>
                <p className="text-sm font-bold text-white">
                  {licenceNo ? `Licence No: ${licenceNo}` : "Government Licensed Institute"}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold-brand flex items-center justify-center text-gold shrink-0">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase font-extrabold tracking-wider text-gold">Registered Trademark</p>
                <p className="text-sm font-bold text-white">
                  {trademarkNo ? `Trade Mark No: ${trademarkNo}` : "Registered Trademark"}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold-brand flex items-center justify-center text-gold shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase font-extrabold tracking-wider text-gold">Main Campus Kot Addu</p>
                <p className="text-sm font-bold text-white">
                  {address || "88 Road, Near Benazir Income Support Office, Building Old Nadra Office, Kot Addu"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Institute Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gold-brand bg-white shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Al-Muntazir Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h4 className="text-white font-extrabold font-heading text-base leading-tight">
                  AL-MUNTAZIR
                </h4>
                <p className="text-xs text-gold font-medium">Technical Training &amp; Trade Center</p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-300">
              {footerText ||
                (ownerName
                  ? `Premier technical vocational training institute in Kot Addu. Providing practical workshop training in certified industrial trades under the supervision of ${ownerName}.`
                  : "Premier technical vocational training institute in Kot Addu. Providing practical workshop training in certified industrial trades.")}
            </p>
            <div className="pt-2 text-xs space-y-1 text-slate-400">
              {ownerName && (
                <p><strong className="text-slate-200">Owner:</strong> {ownerName}</p>
              )}
              {licenceNo && (
                <p><strong className="text-slate-200">Licence No:</strong> {licenceNo}</p>
              )}
              {trademarkNo && (
                <p><strong className="text-slate-200">Trade Mark No:</strong> {trademarkNo}</p>
              )}
            </div>

            {/* Social Media Links from Settings */}
            <div className="pt-3 border-t border-navy-800">
              <p className="text-[11px] uppercase font-extrabold tracking-wider text-gold mb-2.5">
                Connect With Us
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href={socialLinks.facebook || "https://facebook.com/almuntazirttc"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-full bg-navy-900 border border-gold-brand/40 hover:border-gold hover:bg-gold/20 text-gold flex items-center justify-center transition shadow-sm hover:scale-105 active:scale-95"
                  title="Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a
                  href={socialLinks.instagram || "https://instagram.com/almuntazirttc"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-navy-900 border border-gold-brand/40 hover:border-gold hover:bg-gold/20 text-gold flex items-center justify-center transition shadow-sm hover:scale-105 active:scale-95"
                  title="Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href={socialLinks.youtube || "https://youtube.com/@almuntazirttc"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-full bg-navy-900 border border-gold-brand/40 hover:border-gold hover:bg-gold/20 text-gold flex items-center justify-center transition shadow-sm hover:scale-105 active:scale-95"
                  title="YouTube"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href={socialLinks.tiktok || "https://tiktok.com/@almuntazirttc"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-8 h-8 rounded-full bg-navy-900 border border-gold-brand/40 hover:border-gold hover:bg-gold/20 text-gold flex items-center justify-center transition shadow-sm hover:scale-105 active:scale-95"
                  title="TikTok"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links & Sections */}
          <div>
            <h4 className="text-white font-extrabold font-heading text-sm uppercase tracking-wider mb-4 border-l-2 border-gold-brand pl-2.5">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <Link href="/" className="hover:text-gold transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-gold transition">
                  All Technical Courses
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold transition">
                  About the Institute &amp; Leadership
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition">
                  Contact &amp; Campus Map
                </Link>
              </li>
              <li>
                <Link href="/verify" className="hover:text-gold transition text-gold flex items-center gap-1 font-bold">
                  <span>Verify Certificate</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </li>
              {demands.length > 0 && (
                <li>
                  <Link href="/#demands" className="text-slate-300 hover:text-gold transition flex items-center gap-1">
                    <span>Overseas Demands</span>
                    <ExternalLink className="w-3 h-3 text-gold" />
                  </Link>
                </li>
              )}
              {stories.length > 0 && (
                <li className="pt-2 border-t border-navy-800">
                  <Link href="/#stories" className="text-slate-300 hover:text-gold transition flex items-center gap-1">
                    <span>Success Stories</span>
                    <ExternalLink className="w-3 h-3 text-gold" />
                  </Link>
                </li>
              )}
              {gallery.length > 0 && (
                <li>
                  <Link href="/#gallery" className="text-slate-300 hover:text-gold transition flex items-center gap-1">
                    <span>Workshop Gallery</span>
                    <ExternalLink className="w-3 h-3 text-gold" />
                  </Link>
                </li>
              )}
              <li>
                <Link href="/#admission-process" className="text-slate-300 hover:text-gold transition flex items-center gap-1">
                  <span>Admission Process</span>
                  <ExternalLink className="w-3 h-3 text-gold" />
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="text-slate-300 hover:text-gold transition flex items-center gap-1">
                  <span>Frequently Asked Questions</span>
                  <ExternalLink className="w-3 h-3 text-gold" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Courses */}
          <div>
            <h4 className="text-white font-extrabold font-heading text-sm uppercase tracking-wider mb-4 border-l-2 border-gold-brand pl-2.5">
              Technical Trades
            </h4>
            {isLoading ? (
              <div className="space-y-2.5">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between animate-pulse">
                    <div className="h-3.5 bg-navy-800 rounded w-28" />
                    <div className="h-3 bg-navy-900 rounded w-14" />
                  </div>
                ))}
              </div>
            ) : courses.length > 0 ? (
              <ul className="space-y-2 text-xs">
                {courses.slice(0, 6).map((c) => (
                  <li key={c.id}>
                    <Link
                      href={`/courses#${c.id}`}
                      className="hover:text-gold transition flex items-center justify-between"
                    >
                      <span>{c.course_name}</span>
                      <span className="text-[11px] text-slate-400 font-medium">{c.duration}</span>
                    </Link>
                  </li>
                ))}
                <li className="pt-1">
                  <Link href="/courses" className="text-gold font-bold hover:underline inline-block">
                    View All {courses.length} Courses &rarr;
                  </Link>
                </li>
              </ul>
            ) : (
              <p className="text-xs text-slate-400">No courses available at this time.</p>
            )}
          </div>

          {/* Col 4: Contact Details */}
          <div>
            <h4 className="text-white font-extrabold font-heading text-sm uppercase tracking-wider mb-4 border-l-2 border-gold-brand pl-2.5">
              Campus Contact
            </h4>
            <div className="space-y-3 text-xs">
              {address && (
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span className="text-slate-300">{address}</span>
                </div>
              )}
              {landline && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase">Landline (Kot Addu)</p>
                    <a href={formatTelHref(landline)} className="text-white font-bold hover:text-gold">
                      {landline}
                    </a>
                  </div>
                </div>
              )}
              {whatsapp1 && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase">Primary Mobile / Call</p>
                    <a
                      href={formatTelHref(whatsapp1)}
                      className="text-white font-bold hover:text-gold"
                    >
                      {whatsapp1}
                    </a>
                  </div>
                </div>
              )}
              {whatsapp2 && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase">Secondary Mobile / Call</p>
                    <a
                      href={formatTelHref(whatsapp2)}
                      className="text-white font-bold hover:text-gold"
                    >
                      {whatsapp2}
                    </a>
                  </div>
                </div>
              )}
              {email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-gold shrink-0" />
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase">Official Email</p>
                    <a
                      href={`mailto:${email}`}
                      className="text-white font-bold hover:text-gold break-all"
                    >
                      {email}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-navy-800 text-center md:flex md:justify-between md:items-center text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {instituteName}. All rights reserved.</p>
          {(licenceNo || trademarkNo) && (
            <p className="mt-2 md:mt-0 flex items-center justify-center gap-2">
              {licenceNo && <span>Licence: {licenceNo}</span>}
              {licenceNo && trademarkNo && <span>•</span>}
              {trademarkNo && <span>Trade Mark: {trademarkNo}</span>}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
