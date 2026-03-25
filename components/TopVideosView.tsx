"use client";
import { useState } from "react";
import { TrendingUp, Flame, Eye, ThumbsUp, MessageCircle, BarChart2, TrendingDown } from "lucide-react";
import VideoAnalyticsPopup from "./VideoAnalyticsPopup";
import type { Video } from "@/lib/mockData";

function fmt(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

type SortKey = "views" | "likes" | "comments" | "viewsGrowth";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "views", label: "Most Viewed" },
  { key: "likes", label: "Most Liked" },
  { key: "comments", label: "Most Comments" },
  { key: "viewsGrowth", label: "Fastest Growing" },
];

export default function TopVideosView({ videos }: { videos: Video[] }) {
  const [sort, setSort] = useState<SortKey>("views");
  const [onlyTrending, setOnlyTrending] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const sorted = [...videos]
    .filter((v) => !onlyTrending || v.trending)
    .sort((a, b) => (b[sort] as number) - (a[sort] as number));

  return (
    <div className="space-y-5">
      {/* Header + filters */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={16} className="text-red-500" />
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Top Videos</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {SORTS.map((s) => (
            <button
              key={s.key}
              onClick={() => setSort(s.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                sort === s.key
                  ? "bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-sm"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {s.label}
            </button>
          ))}
          <button
            onClick={() => setOnlyTrending((p) => !p)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ml-auto ${
              onlyTrending
                ? "bg-orange-500 text-white"
                : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            <Flame size={12} />
            Trending Only
          </button>
        </div>
      </div>

      {/* Video list */}
      <div className="space-y-3">
        {sorted.map((video, idx) => (
          <div
            key={video.id}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-4 flex gap-4 hover:shadow-md transition-shadow"
          >
            {/* Rank */}
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 ${
              idx === 0 ? "bg-yellow-100 dark:bg-yellow-950 text-yellow-600 dark:text-yellow-400" :
              idx === 1 ? "bg-gray-100 dark:bg-gray-800 text-gray-500" :
              idx === 2 ? "bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400" :
              "bg-gray-50 dark:bg-gray-800 text-gray-400"
            }`}>
              {idx + 1}
            </div>

            {/* Thumbnail */}
            <a
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-24 h-16 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 flex-shrink-0 relative group"
            >
              <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" />
              {video.trending && (
                <span className="absolute top-1 left-1 bg-orange-500 text-white text-[8px] font-bold px-1 py-0.5 rounded-md flex items-center gap-0.5">
                  <Flame size={7} /> Hot
                </span>
              )}
            </a>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <a
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-gray-900 dark:text-white line-clamp-2 mb-2 hover:text-red-500 transition-colors block"
              >
                {video.title}
              </a>
              <div className="flex items-center gap-3 text-[10px] text-gray-500 dark:text-gray-400 mb-2">
                <span className="flex items-center gap-1"><Eye size={10} />{fmt(video.views)}</span>
                <span className="flex items-center gap-1"><ThumbsUp size={10} />{fmt(video.likes)}</span>
                <span className="flex items-center gap-1"><MessageCircle size={10} />{fmt(video.comments)}</span>
                <span className="ml-auto">{timeAgo(video.publishedAt)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`flex items-center gap-0.5 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                  video.viewsGrowth >= 0 ? "bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400" : "bg-red-50 dark:bg-red-950 text-red-500 dark:text-red-400"
                }`}>
                  {video.viewsGrowth >= 0 ? <TrendingUp size={9} /> : <TrendingDown size={9} />}
                  {video.viewsGrowth > 0 ? "+" : ""}{video.viewsGrowth}%
                </span>
                <button
                  onClick={() => setSelectedVideo(video)}
                  className="flex items-center gap-1 text-[10px] font-semibold text-red-500 dark:text-red-400 border border-red-200 dark:border-red-900 px-2 py-0.5 rounded-full hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
                >
                  <BarChart2 size={9} />
                  View Analytics
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedVideo && (
        <VideoAnalyticsPopup video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      )}
    </div>
  );
}
