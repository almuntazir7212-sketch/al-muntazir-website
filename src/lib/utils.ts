import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { INSTITUTE } from "@/data/institute";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Builds direct WhatsApp URL with pre-filled message
 */
export function getWhatsAppUrl(message?: string, number = INSTITUTE.primaryWhatsAppClean): string {
  const base = `https://wa.me/${number}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds pre-filled admission application message for WhatsApp
 */
export function buildAdmissionMessage(data: {
  fullName: string;
  fatherName: string;
  phone: string;
  cnic: string;
  course: string;
  message?: string;
}): string {
  return [
    `*NEW ADMISSION INQUIRY*`,
    `------------------------------------`,
    `*Institute:* ${INSTITUTE.fullNameWithCity}`,
    `*Student Name:* ${data.fullName.trim()}`,
    `*Father Name:* ${data.fatherName.trim()}`,
    `*Phone:* ${data.phone.trim()}`,
    `*CNIC:* ${data.cnic.trim()}`,
    `*Selected Course:* ${data.course.trim()}`,
    data.message ? `*Message:* ${data.message.trim()}` : null,
    `------------------------------------`,
    `Sent from official website (${INSTITUTE.domain})`,
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * Builds course inquiry message for WhatsApp
 */
export function buildCourseInquiryMessage(courseName: string): string {
  return `Hello, I want to apply for the *${courseName}* course at Al-Muntazir Technical Training & Trade Center, Kot Addu. Please share the admission procedure and schedule.`;
}

/**
 * Builds contact form inquiry message for WhatsApp
 */
export function buildContactMessage(data: {
  fullName: string;
  phone: string;
  course: string;
  message: string;
}): string {
  return [
    `*WEBSITE CONTACT INQUIRY*`,
    `------------------------------------`,
    `*Full Name:* ${data.fullName.trim()}`,
    `*Phone:* ${data.phone.trim()}`,
    `*Interested Course:* ${data.course.trim()}`,
    `*Message:* ${data.message.trim()}`,
    `------------------------------------`,
    `Sent from ${INSTITUTE.domain}`,
  ].join("\n");
}

/**
 * Converts any Google Maps place URL, CID, short link or query into a place embed iframe URL.
 * Defaults to the verified Al-Muntazir Technical Training Centre place embed.
 */
export function getMapEmbedUrl(mapUrl?: string): string {
  const defaultEmbed =
    "https://maps.google.com/maps?cid=12856586827725657206&output=embed";
  if (!mapUrl || typeof mapUrl !== "string") return defaultEmbed;

  const trimmed = mapUrl.trim();
  if (!trimmed) return defaultEmbed;

  // Known short link or CID for Al-Muntazir Technical Training Centre
  if (
    trimmed.includes("maps.app.goo.gl/aJeyGD87DptBatq6A") ||
    trimmed.includes("12856586827725657206") ||
    trimmed.includes("0xb26bc59a4a8dd476")
  ) {
    return defaultEmbed;
  }

  // Already an embed url
  if (trimmed.includes("output=embed") || trimmed.includes("/maps/embed")) {
    return trimmed;
  }

  // Google Maps Hex CID pattern :0x([0-9a-fA-F]+)
  const hexCidMatch = trimmed.match(/:0x([0-9a-fA-F]+)/);
  if (hexCidMatch) {
    try {
      const decimalCid = BigInt("0x" + hexCidMatch[1]).toString();
      return `https://maps.google.com/maps?cid=${decimalCid}&output=embed`;
    } catch {
      // ignore and fallback to next matcher
    }
  }

  // Direct decimal CID parameter
  const cidParamMatch = trimmed.match(/[?&]cid=(\d+)/);
  if (cidParamMatch) {
    return `https://maps.google.com/maps?cid=${cidParamMatch[1]}&output=embed`;
  }

  // Google Maps /place/<Place+Name>
  const placeMatch = trimmed.match(/\/place\/([^/@?#]+)/);
  if (placeMatch) {
    const placeName = decodeURIComponent(placeMatch[1].replace(/\+/g, " "));
    return `https://maps.google.com/maps?q=${encodeURIComponent(placeName)}&t=&z=17&ie=UTF8&iwloc=B&output=embed`;
  }

  // Search query parameter
  const qMatch = trimmed.match(/[?&]q=([^&]+)/);
  if (qMatch) {
    return `https://maps.google.com/maps?q=${qMatch[1]}&t=&z=17&ie=UTF8&iwloc=B&output=embed`;
  }

  // Coordinate pattern /@lat,lng
  const coordsMatch = trimmed.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  if (coordsMatch) {
    return `https://maps.google.com/maps?q=${coordsMatch[1]},${coordsMatch[2]}&t=&z=17&ie=UTF8&iwloc=B&output=embed`;
  }

  // Plain address or search string (not an http URL)
  if (!/^https?:\/\//i.test(trimmed)) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(trimmed)}&t=&z=17&ie=UTF8&iwloc=B&output=embed`;
  }

  return defaultEmbed;
}

/**
 * Checks if a Google Maps URL is a shortened redirect link that needs server-side expansion.
 */
export function isShortMapUrl(mapUrl?: string): boolean {
  if (!mapUrl) return false;
  const trimmed = mapUrl.trim();
  if (trimmed.includes("maps.app.goo.gl/aJeyGD87DptBatq6A")) return false;
  return /^https?:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps)\//i.test(trimmed);
}

/**
 * Normalizes a phone number into a spaceless `tel:` href (e.g. `tel:+92662240999`).
 */
export function formatTelHref(phone?: string | null): string {
  if (!phone) return "#";
  const cleaned = phone.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : "#";
}

/**
 * Formats a CNIC number into standard Pakistani 5-7-1 format (XXXXX-XXXXXXX-X).
 * Strips all non-digit characters (including existing dashes or spaces),
 * and re-applies 5-7-1. Gracefully falls back to original trimmed string if not 13 digits.
 */
export function formatCNIC(cnic?: string | null): string {
  if (!cnic) return "";
  const digits = cnic.replace(/\D/g, "");
  if (digits.length === 13) {
    return `${digits.slice(0, 5)}-${digits.slice(5, 12)}-${digits.slice(12)}`;
  }
  return cnic.trim();
}

