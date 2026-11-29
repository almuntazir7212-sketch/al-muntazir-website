"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import {
  InstituteSettings,
  Course,
  GalleryPhoto,
  SuccessStory,
} from "@/types/institute";
import { DataService } from "@/lib/data-service";

interface InstituteContextType {
  settings: InstituteSettings | null;
  courses: Course[];
  gallery: GalleryPhoto[];
  stories: SuccessStory[];
  isLoading: boolean;
  refresh: () => Promise<void>;
  // Derived helper getters
  instituteName: string;
  ownerName: string;
  licenceNo: string;
  trademarkNo: string;
  address: string;
  landline: string;
  whatsapp1: string;
  whatsapp2: string;
  timings: string;
  floatingWhatsapp: string;
  heroHeadline: string;
  heroSubtext: string;
  aboutText: string;
  footerText: string;
}

const InstituteContext = createContext<InstituteContextType | undefined>(
  undefined
);

export function InstituteProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<InstituteSettings | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [gallery, setGallery] = useState<GalleryPhoto[]>([]);
  const [stories, setStories] = useState<SuccessStory[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [fetchedSettings, fetchedCourses, fetchedGallery, fetchedStories] =
        await Promise.all([
          DataService.getInstituteSettings(),
          DataService.getCourses(),
          DataService.getGalleryPhotos(),
          DataService.getSuccessStories(),
        ]);

      setSettings(fetchedSettings);
      setCourses(fetchedCourses);
      setGallery(fetchedGallery);
      setStories(fetchedStories);
    } catch (err) {
      console.warn("InstituteProvider: error loading data from Supabase:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const value: InstituteContextType = {
    settings,
    courses,
    gallery,
    stories,
    isLoading,
    refresh: loadData,
    instituteName: settings?.name || "Al-Muntazir Technical Training & Trade Center",
    ownerName: settings?.owner || "",
    licenceNo: settings?.licence_no || "",
    trademarkNo: settings?.trademark_no || "",
    address: settings?.address || "",
    landline: settings?.landline || "",
    whatsapp1: settings?.whatsapp1 || "",
    whatsapp2: settings?.whatsapp2 || "",
    timings: settings?.timings || "",
    floatingWhatsapp:
      settings?.floating_whatsapp || settings?.whatsapp1 || "",
    heroHeadline: settings?.hero_headline || "",
    heroSubtext: settings?.hero_subtext || "",
    aboutText: settings?.about_text || "",
    footerText: settings?.footer_text || "",
  };

  return (
    <InstituteContext.Provider value={value}>
      {children}
    </InstituteContext.Provider>
  );
}

export function useInstitute() {
  const context = useContext(InstituteContext);
  if (!context) {
    throw new Error("useInstitute must be used within an InstituteProvider");
  }
  return context;
}
