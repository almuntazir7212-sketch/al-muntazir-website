/**
 * HD Trade-Accurate Photos for Technical Courses
 * Every trade has an authentic, verified high-resolution photo.
 * When the admin uploads a custom image in the admin panel, that uploaded image takes precedence.
 */
export const TRADE_PHOTOS: Record<string, string> = {
  "multi welder":
    "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80",
  "argon welder":
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
  "electric welder":
    "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=1200&q=80",
  "6gr welder":
    "https://images.unsplash.com/photo-1534398079543-7ae6d016b86a?auto=format&fit=crop&w=1200&q=80",
  "pipe fitter":
    "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
  "pipe fabricator":
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
  "fire watcher":
    "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=1200&q=80",
  "instrument technician":
    "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1200&q=80",
  "electrical technician":
    "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80",
  "industrial electrician":
    "https://images.unsplash.com/photo-1581092446327-9b52bd1570c2?auto=format&fit=crop&w=1200&q=80",
  "building electrician":
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
  "plumber":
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
