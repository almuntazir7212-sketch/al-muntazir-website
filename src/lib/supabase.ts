import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://pewkkdybeyiixlregygj.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBld2trZHliZXlpaXhscmVneWdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU0NDc3MDUsImV4cCI6MjExMTAyMzcwNX0.lCS-nUxMmmXtuFphoN55ucsR6lYfxKdzyjl3wqyYHKI";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  global: {
    fetch: (input, init) =>
      fetch(input, {
        ...init,
        cache: "no-store",
      }),
  },
});

export interface StudentRecord {
  id: string;
  student_name: string;
  father_name: string;
  cnic?: string;
  phone?: string;
  course_name: string;
  duration: string;
  created_at?: string;
}

export interface CertificateRecord {
  id: string;
  certificate_id: string;
  student_id?: string;
  issue_date: string;
  status: "active" | "revoked";
  left_signatory_name: string;
  left_signatory_title: string;
  left_signature_url?: string;
  right_signatory_name: string;
  right_signatory_title: string;
  right_signature_url?: string;
  stamp_url?: string;
  subjects: string[];
  students?: StudentRecord;
  student_name?: string;
  father_name?: string;
  cnic?: string;
  course_name?: string;
  duration?: string;
  marks?: string;
  marks_percentage?: number;
  grade?: string;
  held_from?: string;
  held_to?: string;
  created_at?: string;
}
