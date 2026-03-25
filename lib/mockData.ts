export type Video = {
  id: string;
  title: string;
  thumbnail: string;
  views: number;
  likes: number;
  comments: number;
  publishedAt: string;
  duration: string;
  trending: boolean;
  viewsGrowth: number;
  keywords: string[];
  avgViewDuration: string;
  impressionCTR: number;
  category: string;
};

export type ChannelData = {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  banner: string;
  description: string;
  subscribers: number;
  totalViews: number;
  totalVideos: number;
  country: string;
  joinedDate: string;
  videos: Video[];
  dailyViews: { date: string; views: number; impressions: number; subscribers: number; likes: number }[];
  audienceCountries: { country: string; code: string; flag: string; percent: number; viewers: number }[];
  audienceAges: { range: string; percent: number }[];
  audienceGender: { male: number; female: number; other: number };
  audienceDevices: { device: string; percent: number }[];
};

// Generate 30 days of data
function gen30Days() {
  const data = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const base = 140000 + Math.random() * 180000;
    data.push({
      date: label,
      views: Math.round(base),
      impressions: Math.round(base * 6.2 + Math.random() * 50000),
      subscribers: Math.round(800 + Math.random() * 2400),
      likes: Math.round(base * 0.04 + Math.random() * 1000),
    });
  }
  return data;
}

export const MOCK_CHANNEL: ChannelData = {
  id: "UC_mock_001",
  name: "TechWithTim",
  handle: "@TechWithTim",
  avatar: "https://yt3.googleusercontent.com/ytc/APkrFKZWeMCsx4Q9e_Hm6nhOOUQ3fv96QGUXiMr1-pPP=s176-c-k-c0x00ffffff-no-rj",
  banner: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1200&q=80",
  description: "Python tutorials, machine learning, and software engineering. New videos every week to help you level up your coding skills.",
  subscribers: 1240000,
  totalViews: 89500000,
  totalVideos: 422,
  country: "Canada",
  joinedDate: "2018-03-12",
  dailyViews: gen30Days(),
  audienceCountries: [
    { country: "United States", code: "US", flag: "🇺🇸", percent: 34, viewers: 421600 },
    { country: "India", code: "IN", flag: "🇮🇳", percent: 22, viewers: 272800 },
    { country: "United Kingdom", code: "GB", flag: "🇬🇧", percent: 9, viewers: 111600 },
    { country: "Canada", code: "CA", flag: "🇨🇦", percent: 7, viewers: 86800 },
    { country: "Germany", code: "DE", flag: "🇩🇪", percent: 5, viewers: 62000 },
    { country: "Australia", code: "AU", flag: "🇦🇺", percent: 4, viewers: 49600 },
    { country: "Brazil", code: "BR", flag: "🇧🇷", percent: 4, viewers: 49600 },
    { country: "France", code: "FR", flag: "🇫🇷", percent: 3, viewers: 37200 },
    { country: "Netherlands", code: "NL", flag: "🇳🇱", percent: 2, viewers: 24800 },
    { country: "Other", code: "XX", flag: "🌍", percent: 10, viewers: 124000 },
  ],
  audienceAges: [
    { range: "13–17", percent: 8 },
    { range: "18–24", percent: 31 },
    { range: "25–34", percent: 38 },
    { range: "35–44", percent: 14 },
    { range: "45–54", percent: 6 },
    { range: "55+", percent: 3 },
  ],
  audienceGender: { male: 72, female: 25, other: 3 },
  audienceDevices: [
    { device: "Mobile", percent: 54 },
    { device: "Desktop", percent: 31 },
    { device: "Tablet", percent: 9 },
    { device: "TV", percent: 6 },
  ],
  videos: [
    {
      id: "v1",
      title: "Python Full Course for Beginners 2024 — 12 Hours",
      thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=480&q=80",
      views: 2100000, likes: 87000, comments: 4200,
      publishedAt: "2024-04-01", duration: "12:04:22",
      trending: true, viewsGrowth: 42,
      keywords: ["python", "beginner", "tutorial", "programming", "full course"],
      avgViewDuration: "24:18", impressionCTR: 8.4, category: "Tutorial",
    },
    {
      id: "v2",
      title: "Build a SaaS App with Next.js 14 & Stripe",
      thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=480&q=80",
      views: 980000, likes: 41000, comments: 2100,
      publishedAt: "2024-03-22", duration: "3:21:10",
      trending: true, viewsGrowth: 28,
      keywords: ["nextjs", "saas", "stripe", "react", "fullstack"],
      avgViewDuration: "18:44", impressionCTR: 7.1, category: "Project",
    },
    {
      id: "v3",
      title: "Machine Learning Crash Course — Beginner to Pro",
      thumbnail: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=480&q=80",
      views: 760000, likes: 32000, comments: 1800,
      publishedAt: "2024-03-15", duration: "5:44:00",
      trending: false, viewsGrowth: 12,
      keywords: ["machine learning", "AI", "python", "data science", "neural networks"],
      avgViewDuration: "31:05", impressionCTR: 6.8, category: "Tutorial",
    },
    {
      id: "v4",
      title: "React vs Next.js in 2024 — Which Should You Learn?",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=480&q=80",
      views: 540000, likes: 22000, comments: 3400,
      publishedAt: "2024-03-10", duration: "18:32",
      trending: false, viewsGrowth: -4,
      keywords: ["react", "nextjs", "comparison", "web development", "javascript"],
      avgViewDuration: "11:22", impressionCTR: 5.9, category: "Comparison",
    },
    {
      id: "v5",
      title: "I Built a Full Stack App in 24 Hours",
      thumbnail: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=480&q=80",
      views: 1450000, likes: 61000, comments: 5100,
      publishedAt: "2024-04-08", duration: "28:14",
      trending: true, viewsGrowth: 67,
      keywords: ["challenge", "fullstack", "24 hours", "coding", "project"],
      avgViewDuration: "19:33", impressionCTR: 9.2, category: "Challenge",
    },
    {
      id: "v6",
      title: "Stop Using useState — Use This Instead",
      thumbnail: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=480&q=80",
      views: 320000, likes: 18000, comments: 920,
      publishedAt: "2024-02-28", duration: "14:55",
      trending: false, viewsGrowth: -11,
      keywords: ["react", "hooks", "state management", "tips", "javascript"],
      avgViewDuration: "9:41", impressionCTR: 4.3, category: "Tips",
    },
    {
      id: "v7",
      title: "Docker for Developers — Complete Guide 2024",
      thumbnail: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=480&q=80",
      views: 890000, likes: 37000, comments: 2700,
      publishedAt: "2024-03-28", duration: "2:10:44",
      trending: true, viewsGrowth: 33,
      keywords: ["docker", "devops", "containers", "deployment", "tutorial"],
      avgViewDuration: "22:17", impressionCTR: 7.6, category: "Tutorial",
    },
    {
      id: "v8",
      title: "TypeScript Tips That Will Change How You Code",
      thumbnail: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=480&q=80",
      views: 410000, likes: 19000, comments: 1100,
      publishedAt: "2024-02-14", duration: "22:08",
      trending: false, viewsGrowth: 5,
      keywords: ["typescript", "tips", "javascript", "types", "best practices"],
      avgViewDuration: "14:52", impressionCTR: 5.1, category: "Tips",
    },
  ],
};
