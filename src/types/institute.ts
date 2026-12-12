export interface DemandItem {
  id: string;
  title: string;
  country: string;
  trade?: string;
  company?: string;
  vacancies?: string | number;
  salary?: string;
  description?: string;
  is_active?: boolean;
  created_at?: string;
}

export interface InstituteSettings {
  name: string;
  owner: string;
  licence_no: string;
  trademark_no: string;
  address: string;
  landline: string;
  whatsapp1: string;
  whatsapp2: string;
  email?: string;
  timings: string;
  map_url?: string;
  hero_headline?: string;
  hero_subtext?: string;
  about_text?: string;
  footer_text?: string;
  floating_whatsapp?: string;
  social_links?: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    tiktok?: string;
  };
  faqs?: { question: string; answer: string }[];
  demands?: DemandItem[];
}

export interface Course {
  id: string;
  course_name: string;
  duration: string;
  subjects: string[];
  photo_url?: string;
  badge?: string;
  short_description?: string;
  display_order?: number;
  is_active?: boolean;
  created_at?: string;
}

export interface GalleryPhoto {
  id: string;
  photo_url: string;
  caption: string;
  category?: string;
  folder?: string;
  sort_order: number;
  created_at?: string;
}

export interface SuccessStory {
  id: string;
  student_name: string;
  course_name?: string;
  job?: string;
  story?: string;
  photo_url?: string;
  video_url?: string;
  folder?: string;
  created_at?: string;
}
