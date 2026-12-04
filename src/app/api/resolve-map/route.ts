import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const ALLOWED_SHORT_HOSTS = new Set(["maps.app.goo.gl", "goo.gl"]);

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url")?.trim();
  if (!url) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return NextResponse.json({ error: "Invalid url" }, { status: 400 });
  }

  if (
    parsed.protocol !== "https:" ||
    !ALLOWED_SHORT_HOSTS.has(parsed.hostname.toLowerCase()) ||
    (parsed.hostname.toLowerCase() === "goo.gl" && !parsed.pathname.startsWith("/maps"))
  ) {
    return NextResponse.json({ error: "Unsupported host" }, { status: 400 });
  }

  try {
    const res = await fetch(parsed.toString(), {
      method: "GET",
      redirect: "manual",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; AlMuntazirWebsite/1.0)",
      },
    });
    const location = res.headers.get("location");
    if (location && location.includes("google.com/maps")) {
      return NextResponse.json({ resolvedUrl: location });
    }
    return NextResponse.json({ resolvedUrl: url });
  } catch {
    return NextResponse.json({ resolvedUrl: url });
  }
}
