import { NextRequest, NextResponse } from "next/server";

const API_KEY = process.env.YOUTUBE_API_KEY!;
const BASE = "https://www.googleapis.com/youtube/v3";

// Parse channel handle/@handle/channel ID/URL into a usable identifier
function parseInput(raw: string): { type: "handle" | "id" | "username"; value: string } | null {
  const s = raw.trim();

  // Already a channel ID (UCxxxxxxx)
  if (/^UC[\w-]{22}$/.test(s)) return { type: "id", value: s };

  // @handle
  const handleMatch = s.match(/(?:youtube\.com\/)?@([\w.-]+)/);
  if (handleMatch) return { type: "handle", value: "@" + handleMatch[1] };

  // youtube.com/channel/UCxxx
  const channelMatch = s.match(/youtube\.com\/channel\/(UC[\w-]{22})/);
  if (channelMatch) return { type: "id", value: channelMatch[1] };

  // youtube.com/c/name or youtube.com/user/name
  const nameMatch = s.match(/youtube\.com\/(?:c\/|user\/)([\w.-]+)/);
  if (nameMatch) return { type: "username", value: nameMatch[1] };

  // bare @handle without URL
  if (s.startsWith("@")) return { type: "handle", value: s };

  // fallback — treat as handle
  if (/^[\w.-]+$/.test(s)) return { type: "handle", value: "@" + s };

  return null;
}

async function yt(endpoint: string, params: Record<string, string>) {
  const url = new URL(`${BASE}/${endpoint}`);
  url.searchParams.set("key", API_KEY);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url.toString());
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message ?? `YouTube API error ${res.status}`);
  }
  return res.json();
}

export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get("url");
  if (!raw) return NextResponse.json({ error: "Missing url param" }, { status: 400 });

  try {
    const parsed = parseInput(raw);
    if (!parsed) return NextResponse.json({ error: "Could not parse channel URL" }, { status: 400 });

    // Step 1 — resolve channel ID
    let channelId: string;

    if (parsed.type === "id") {
      channelId = parsed.value;
    } else if (parsed.type === "handle") {
      // forHandle lookup
      const data = await yt("channels", {
        part: "id",
        forHandle: parsed.value.replace(/^@/, ""),
        maxResults: "1",
      });
      if (!data.items?.length) return NextResponse.json({ error: "Channel not found" }, { status: 404 });
      channelId = data.items[0].id;
    } else {
      // username lookup
      const data = await yt("channels", {
        part: "id",
        forUsername: parsed.value,
        maxResults: "1",
      });
      if (!data.items?.length) return NextResponse.json({ error: "Channel not found" }, { status: 404 });
      channelId = data.items[0].id;
    }

    // Step 2 — channel details
    const channelData = await yt("channels", {
      part: "snippet,statistics,brandingSettings",
      id: channelId,
    });
    if (!channelData.items?.length) return NextResponse.json({ error: "Channel not found" }, { status: 404 });
    const ch = channelData.items[0];

    // Step 3 — latest 20 videos via search
    const searchData = await yt("search", {
      part: "id",
      channelId,
      order: "date",
      type: "video",
      maxResults: "20",
    });
    const videoIds: string[] = (searchData.items ?? []).map((i: { id: { videoId: string } }) => i.id.videoId).filter(Boolean);

    // Step 4 — video details (stats + snippet + contentDetails)
    let videos: unknown[] = [];
    if (videoIds.length) {
      const videoData = await yt("videos", {
        part: "snippet,statistics,contentDetails",
        id: videoIds.join(","),
      });
      videos = videoData.items ?? [];
    }

    return NextResponse.json({ channel: ch, videos });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
