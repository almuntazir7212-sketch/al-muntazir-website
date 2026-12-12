/**
 * HD Trade-Accurate Photos for Technical Courses
 * Every trade has an authentic, verified high-resolution photo.
 * When the admin uploads a custom image in the admin panel, that uploaded image takes precedence.
 */
export const TRADE_PHOTOS: Record<string, string> = {
  "multi welder":
    "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80",
  "argon welder": "/images/courses/argon-welder.jpg",
  "electric welder": "/images/courses/electric-welder.jpg",
  "6gr welder": "/images/courses/6gr-welder.jpg",
  "pipe fitter": "/images/courses/pipe-fitter.jpg",
  "pipe fabricator": "/images/courses/pipe-fabricator.jpg",
  "fire watcher": "/images/courses/fire-watcher.jpg",
  "instrument technician": "/images/courses/instrument-technician.jpg",
  "electrical technician":
    "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80",
  "industrial electrician": "/images/courses/industrial-electrician.jpg",
  "building electrician": "/images/courses/building-electrician.jpg",
  plumber:
    "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1200&q=80",
};

export const DEFAULT_TRADE_PHOTO =
  "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80";

export function getCourseTradePhoto(
  courseName: string,
  uploadedPhotoUrl?: string | null
): string {
  if (uploadedPhotoUrl && uploadedPhotoUrl.trim().length > 0) {
    return uploadedPhotoUrl.trim();
  }

  const normalized = (courseName || "").toLowerCase().trim();
  for (const [trade, url] of Object.entries(TRADE_PHOTOS)) {
    if (normalized.includes(trade) || trade.includes(normalized)) {
      return url;
    }
  }

  return DEFAULT_TRADE_PHOTO;
}
