import { supabase, CertificateRecord } from "@/lib/supabase";
import {
  InstituteSettings,
  Course,
  GalleryPhoto,
  SuccessStory,
  DemandItem,
} from "@/types/institute";
import { DEFAULT_INSTITUTE_SETTINGS } from "@/lib/constants";

export const DataService = {
  /**
   * Fetch institute settings from Supabase (`settings` table, key: 'institute_info').
   */
  async getInstituteSettings(): Promise<InstituteSettings> {
    if (!supabase) return DEFAULT_INSTITUTE_SETTINGS;
    try {
      const { data, error } = await supabase
        .from("settings")
        .select("value")
        .eq("key", "institute_info")
        .maybeSingle();

      if (error || !data || !data.value) {
        return DEFAULT_INSTITUTE_SETTINGS;
      }
      return {
        ...DEFAULT_INSTITUTE_SETTINGS,
        ...data.value,
        social_links: {
          ...DEFAULT_INSTITUTE_SETTINGS.social_links,
          ...(data.value.social_links || {}),
        },
        faqs:
          Array.isArray(data.value.faqs) && data.value.faqs.length > 0
            ? data.value.faqs
            : DEFAULT_INSTITUTE_SETTINGS.faqs,
      } as InstituteSettings;
    } catch (err) {
      console.warn("Failed to fetch institute settings:", err);
      return DEFAULT_INSTITUTE_SETTINGS;
    }
  },

  /**
   * Fetch active courses from Supabase (`courses` table).
   * Returns empty array if none found.
   */
  async getCourses(): Promise<Course[]> {
    if (!supabase) return [];
    try {
      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .eq("is_active", true)
        .order("display_order", { ascending: true });

      if (error || !data) {
        return [];
      }
      return data as Course[];
    } catch (err) {
      console.warn("Failed to fetch courses:", err);
      return [];
    }
  },

  /**
   * Fetch gallery photos from Supabase (`gallery_photos` table).
   * Returns empty array if none found.
   */
  async getGalleryPhotos(): Promise<GalleryPhoto[]> {
    if (!supabase) return [];
    try {
      const { data, error } = await supabase
        .from("gallery_photos")
        .select("*")
        .order("sort_order", { ascending: true });

      if (error || !data) {
        return [];
      }
      return data as GalleryPhoto[];
    } catch (err) {
      console.warn("Failed to fetch gallery photos:", err);
      return [];
    }
  },

  /**
   * Fetch success stories from Supabase (`success_stories` table).
   * Returns empty array if none found.
   */
  async getSuccessStories(): Promise<SuccessStory[]> {
    if (!supabase) return [];
    try {
      const { data, error } = await supabase
        .from("success_stories")
        .select("*")
        .order("created_at", { ascending: false });

      if (error || !data) {
        return [];
      }
      return data as SuccessStory[];
    } catch (err) {
      console.warn("Failed to fetch success stories:", err);
      return [];
    }
  },

  /**
   * Fetch active overseas demands from Supabase (`demands` table if present, or settings.demands).
   * Returns empty array silently when no demands table or active demands exist.
   */
  async getDemands(fallbackDemands?: DemandItem[]): Promise<DemandItem[]> {
    if (!supabase) return Array.isArray(fallbackDemands) ? fallbackDemands : [];
    try {
      const { data, error } = await supabase
        .from("demands")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (!error && Array.isArray(data)) {
        return data as DemandItem[];
      }
      return Array.isArray(fallbackDemands)
        ? fallbackDemands.filter((d) => d && d.is_active !== false)
        : [];
    } catch {
      return Array.isArray(fallbackDemands)
        ? fallbackDemands.filter((d) => d && d.is_active !== false)
        : [];
    }
  },

  /**
   * Fetch certificate by ID or Certificate Number from Supabase.
   */
  async getCertificate(idOrNumber: string): Promise<CertificateRecord | null> {
    if (!supabase) return null;
    try {
      const { data, error } = await supabase
        .from("certificates")
        .select("*")
        .or(`id.eq.${idOrNumber},certificate_id.eq.${idOrNumber}`)
        .maybeSingle();

      if (error || !data) return null;
      return data as CertificateRecord;
    } catch (err) {
      console.warn("Failed to fetch certificate:", err);
      return null;
    }
  },
};
