import { InstituteSettings } from "@/types/institute";

export const DEFAULT_MAP_URL =
  "https://www.google.com/maps/place/Al-Muntazir+Technical+Training+Centre/@30.4540473,70.9738084,17z/data=!3m1!4b1!4m6!3m5!1s0x6062445b24c2351f:0xb26bc59a4a8dd476!8m2!3d30.4540473!4d70.9738084!16s%2Fg%2F11yz6g751b";

export const DEFAULT_INSTITUTE_SETTINGS: InstituteSettings = {
  name: "Al-Muntazir Technical Training & Trade Center, Kot Addu",
  owner: "Haji Imdad Hussain",
  licence_no: "H.213918-6",
  trademark_no: "909294",
  address: "Pull 88 Road, Near Benazir Income Support Office, Building Old Nadra Office, Kot Addu",
  landline: "+92 66 2240999",
  whatsapp1: "+92 314 4037212",
  whatsapp2: "+92 333 4060028",
  email: "almuntazir7212@gmail.com",
  timings: "Monday to Saturday: 8:00 AM - 5:00 PM (Friday break: 12:30 PM - 2:30 PM)",
  map_url: DEFAULT_MAP_URL,
  hero_headline: "Premier Technical Training & Trade Center in Kot Addu",
  hero_subtext: "Empowering youth with certified technical trade skills, government-licensed trade tests, and direct international employment pathways.",
  about_text: "Al-Muntazir Technical Training & Trade Center is a leading technical training and certification institute located in Kot Addu, Punjab. Operating under Government Licence No. H.213918-6 and Trade Mark No. 909294, we provide hands-on workshop training across welding, pipe fabrication, electrical, plumbing, and industrial trades.",
  footer_text: "Al-Muntazir Technical Training & Trade Center, Kot Addu. Government Licensed & Trade Marked Technical Institute.",
  floating_whatsapp: "+92 314 4037212",
  social_links: {
    facebook: "https://facebook.com/almuntazirttc",
    instagram: "https://instagram.com/almuntazirttc",
    youtube: "https://youtube.com/@almuntazirttc",
    tiktok: "https://tiktok.com/@almuntazirttc",
  },
  faqs: [
    {
      question: "What is the duration of courses?",
      answer: "Courses range from 2 to 5 months depending on the trade. Durations are listed next to each course.",
    },
    {
      question: "Will I receive an official certificate after completing the training?",
      answer: "Yes, every passed-out student receives an official certificate with a unique QR code for online verification.",
    },
    {
      question: "How can employers verify our certificate?",
      answer: "Employers can scan the QR code on the certificate or visit almuntazirttc.com/verify/<ID> to confirm legitimacy live.",
    },
    {
      question: "Where is the institute located?",
      answer: "We are located at Pull 88 Road, Near Benazir Income Support Office, Building Old Nadra Office, Kot Addu.",
    },
    {
      question: "How do I get information about fees and admissions?",
      answer: "Please contact our admissions office via WhatsApp at +92 314 4037212 or call +92 66 2240999.",
    },
  ],
};
