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
import { DEFAULT_INSTITUTE_SETTINGS, DEFAULT_MAP_URL } from "@/lib/constants";

interface InstituteContextType {
  settings: InstituteSettings;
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
  mapUrl: string;
}

interface InstituteInitialData {
  settings: InstituteSettings;
  courses: Course[];
  gallery: GalleryPhoto[];
  stories: SuccessStory[];
}

const InstituteContext = createContext<InstituteContextType | undefined>(
  undefined
);

export function InstituteProvider({
  children,
  initialData,
}: {
  children: ReactNode;
  initialData?: InstituteInitialData;
}) {
  const [settings, setSettings] = useState<InstituteSettings>(
    initialData?.settings || DEFAULT_INSTITUTE_SETTINGS
  );
  const [courses, setCourses] = useState<Course[]>(
    initialData?.courses || []
  );
  const [gallery, setGallery] = useState<GalleryPhoto[]>(
    initialData?.gallery || []
  );
  const [stories, setStories] = useState<SuccessStory[]>(
    initialData?.stories || []
  );
  const [isLoading, setIsLoading] = useState(!initialData);

  const loadData = useCallback(async (silent = false) => {
    if (!silent) setIsLoading(true);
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
    loadData(Boolean(initialData));
  }, [loadData, initialData]);

  const value: InstituteContextType = {
    settings,
    courses,
    gallery,
    stories,
    isLoading,
    refresh: () => loadData(false),
    instituteName:
      settings.name || "Al-Muntazir Technical Training & Trade Center",
    ownerName: settings.owner || "Haji Imdad Hussain",
    licenceNo: settings.licence_no || "H.213918-6",
    trademarkNo: settings.trademark_no || "909294",
    address:
      settings.address ||
      "Pull 88 Road, Near Benazir Income Support Office, Building Old Nadra Office, Kot Addu",
    landline: settings.landline || "+92 66 2240999",
    whatsapp1: settings.whatsapp1 || "+92 314 4037212",
    whatsapp2: settings.whatsapp2 || "+92 333 4060028",
    timings: settings.timings || "Mon–Sat 8:00 AM – 5:00 PM",
    floatingWhatsapp:
      settings.floating_whatsapp || settings.whatsapp1 || "+92 314 4037212",
    heroHeadline:
      settings.hero_headline ||
      "Premier Technical Training & Trade Center in Kot Addu",
    heroSubtext:
      settings.hero_subtext ||
      "Empowering youth with certified technical trade skills, government-licensed trade tests, and direct international employment pathways.",
    aboutText: settings.about_text || "",
    footerText: settings.footer_text || "",
    mapUrl: settings.map_url || DEFAULT_MAP_URL,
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
