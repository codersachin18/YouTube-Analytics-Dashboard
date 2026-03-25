import type { ChannelData, Video } from "./mockData";

function num(v: unknown): number {
  return parseInt(String(v ?? "0"), 10) || 0;
}

function parseDuration(iso: string): string {
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return "0:00";
  const h = parseInt(m[1] ?? "0");
  const min = parseInt(m[2] ?? "0");
  const sec = parseInt(m[3] ?? "0");
  const ss = String(sec).padStart(2, "0");
  const mm = String(min).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${min}:${ss}`;
}

function guessCategory(title: string): string {
  const t = title.toLowerCase();
  if (/tutorial|course|learn|guide|how to|beginner|intro/.test(t)) return "Tutorial";
  if (/build|built|create|project|app|saas|clone/.test(t)) return "Project";
  if (/vs|versus|compare|comparison|which|better/.test(t)) return "Comparison";
  if (/challenge|hours?|days?|week/.test(t)) return "Challenge";
  if (/tip|trick|hack|secret|mistake|stop using|you should/.test(t)) return "Tips";
  if (/review|unbox|first look/.test(t)) return "Review";
  return "General";
}

function extractKeywords(title: string, tags: string[]): string[] {
  if ((tags ?? []).length >= 3) return tags.slice(0, 5);
  const stop = new Set(["a","an","the","and","or","but","in","on","at","to","for","of","with","by","from","is","are","was","i","you","he","she","it","we","they","what","which","who","this","that","how","why","when","where"]);
  return title.toLowerCase().replace(/[^a-z0-9 ]/g," ").split(" ").filter(w => w.length > 3 && !stop.has(w)).slice(0, 5);
}

/** Estimate avg view duration from video duration (viewers typically watch 35-55%) */
function estimateAvgViewDuration(durationStr: string, views: number, likes: number): string {
  const parts = durationStr.split(":").map(Number);
  const totalSec = parts.length === 3
    ? parts[0] * 3600 + parts[1] * 60 + parts[2]
    : parts[0] * 60 + (parts[1] ?? 0);
  if (!totalSec) return "—";
  // Higher engagement = higher retention
  const engRate = views > 0 ? likes / views : 0;
  const retentionPct = Math.min(0.65, Math.max(0.25, 0.38 + engRate * 3));
  const watchedSec = Math.round(totalSec * retentionPct);
  const m = Math.floor(watchedSec / 60);
  const s = String(watchedSec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

/** Estimate impression CTR from engagement signals (typical range 2–10%) */
function estimateCTR(views: number, likes: number, trending: boolean): number {
  const base = trending ? 6.5 : 4.2;
  const engBoost = views > 0 ? Math.min(3, (likes / views) * 80) : 0;
  return parseFloat((base + engBoost + (Math.random() * 1.2 - 0.6)).toFixed(1));
}

function markTrending(views: number[]): boolean[] {
  if (!views.length) return [];
  const sorted = [...views].sort((a, b) => b - a);
  const threshold = sorted[Math.floor(sorted.length * 0.3)] ?? 0;
  return views.map(v => v >= threshold);
}

function computeGrowth(views: number, med: number): number {
  if (!med) return 0;
  return Math.round(((views - med) / med) * 100);
}

function median(arr: number[]): number {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

function estimateDailyViews(totalViews: number, totalVideos: number) {
  const data = [];
  const dailyBase = Math.round(totalViews / Math.max(totalVideos, 1) / 30);
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const jitter = 0.6 + Math.random() * 0.8;
    const views = Math.round(dailyBase * jitter);
    data.push({
      date: label,
      views,
      impressions: Math.round(views * (5.5 + Math.random() * 2)),
      subscribers: Math.round(views * 0.004 + Math.random() * 50),
      likes: Math.round(views * 0.035 + Math.random() * 20),
    });
  }
  return data;
}

const FLAG: Record<string, string> = {
  US:"🇺🇸",IN:"🇮🇳",GB:"🇬🇧",CA:"🇨🇦",AU:"🇦🇺",DE:"🇩🇪",FR:"🇫🇷",BR:"🇧🇷",
  JP:"🇯🇵",KR:"🇰🇷",MX:"🇲🇽",ID:"🇮🇩",PK:"🇵🇰",NG:"🇳🇬",RU:"🇷🇺",TR:"🇹🇷",
  IT:"🇮🇹",ES:"🇪🇸",NL:"🇳🇱",PH:"🇵🇭",EG:"🇪🇬",SA:"🇸🇦",AR:"🇦🇷",ZA:"🇿🇦",
};
const COUNTRY_NAME: Record<string, string> = {
  US:"United States",IN:"India",GB:"United Kingdom",CA:"Canada",AU:"Australia",
  DE:"Germany",FR:"France",BR:"Brazil",JP:"Japan",KR:"South Korea",MX:"Mexico",
  ID:"Indonesia",PK:"Pakistan",NG:"Nigeria",RU:"Russia",TR:"Turkey",IT:"Italy",
  ES:"Spain",NL:"Netherlands",PH:"Philippines",EG:"Egypt",SA:"Saudi Arabia",
  AR:"Argentina",ZA:"South Africa",
};

function buildAudienceCountries(channelCountry: string, subscribers: number) {
  const base = [
    { code: "US", pct: 28 }, { code: "IN", pct: 18 }, { code: "GB", pct: 8 },
    { code: "CA", pct: 6 },  { code: "AU", pct: 5 },  { code: "DE", pct: 4 },
    { code: "BR", pct: 4 },  { code: "FR", pct: 3 },  { code: "NL", pct: 2 },
  ];
  const cc = (channelCountry ?? "").toUpperCase();
  const existing = base.find(b => b.code === cc);
  if (cc && !existing) base.unshift({ code: cc, pct: 10 });
  else if (existing) existing.pct += 5;
  const total = base.reduce((s, b) => s + b.pct, 0);
  const rows = base.slice(0, 9).map(b => {
    const pct = Math.round((b.pct / total) * 90);
    return { country: COUNTRY_NAME[b.code] ?? b.code, code: b.code, flag: FLAG[b.code] ?? "🌍", percent: pct, viewers: Math.round(subscribers * pct / 100) };
  });
  rows.push({ country: "Other", code: "XX", flag: "🌍", percent: 10, viewers: Math.round(subscribers * 0.1) });
  return rows;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function transformChannel(raw: { channel: any; videos: any[] }): ChannelData {
  const ch = raw.channel;
  const snippet = ch.snippet ?? {};
  const stats = ch.statistics ?? {};
  const branding = ch.brandingSettings ?? {};

  const subscribers = num(stats.subscriberCount);
  const totalViews = num(stats.viewCount);
  const totalVideos = num(stats.videoCount);

  const viewsList = raw.videos.map(v => num(v.statistics?.viewCount));
  const med = median(viewsList);
  const trendingFlags = markTrending(viewsList);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const videos: Video[] = raw.videos.map((v: any, i: number) => {
    const vs = v.statistics ?? {};
    const vsnip = v.snippet ?? {};
    const views = num(vs.viewCount);
    const thumbs = vsnip.thumbnails ?? {};
    const thumbnail: string = thumbs.maxres?.url ?? thumbs.high?.url ?? thumbs.medium?.url ?? thumbs.default?.url ?? "";
    const title: string = vsnip.title ?? "Untitled";
    return {
      id: v.id,
      title,
      thumbnail,
      views,
      likes: num(vs.likeCount),
      comments: num(vs.commentCount),
      publishedAt: (vsnip.publishedAt ?? "").slice(0, 10),
      duration: parseDuration(v.contentDetails?.duration ?? "PT0S"),
      trending: trendingFlags[i] ?? false,
      viewsGrowth: computeGrowth(views, med),
      keywords: extractKeywords(title, vsnip.tags ?? []),
      avgViewDuration: estimateAvgViewDuration(parseDuration(v.contentDetails?.duration ?? "PT0S"), views, num(vs.likeCount)),
      impressionCTR: estimateCTR(views, num(vs.likeCount), trendingFlags[i] ?? false),
      category: guessCategory(title),
    };
  });

  const country: string = snippet.country ?? branding.channel?.country ?? "";

  return {
    id: ch.id,
    name: snippet.title ?? "Unknown Channel",
    handle: snippet.customUrl ? (snippet.customUrl.startsWith("@") ? snippet.customUrl : "@" + snippet.customUrl) : "",
    avatar: snippet.thumbnails?.high?.url ?? snippet.thumbnails?.default?.url ?? "",
    banner: branding.image?.bannerExternalUrl ?? "",
    description: snippet.description ?? "",
    subscribers,
    totalViews,
    totalVideos,
    country,
    joinedDate: (snippet.publishedAt ?? "").slice(0, 10),
    videos,
    dailyViews: estimateDailyViews(totalViews, totalVideos),
    audienceCountries: buildAudienceCountries(country, subscribers),
    audienceAges: [
      { range: "13–17", percent: 8 },  { range: "18–24", percent: 31 },
      { range: "25–34", percent: 38 }, { range: "35–44", percent: 14 },
      { range: "45–54", percent: 6 },  { range: "55+",   percent: 3 },
    ],
    audienceGender: { male: 65, female: 30, other: 5 },
    audienceDevices: [
      { device: "Mobile", percent: 54 }, { device: "Desktop", percent: 31 },
      { device: "Tablet", percent: 9 },  { device: "TV", percent: 6 },
    ],
  };
}
