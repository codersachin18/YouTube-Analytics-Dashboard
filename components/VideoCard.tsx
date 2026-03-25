"use client";
import { useState } from "react";
import { ThumbsUp, MessageCircle, Eye, TrendingUp, TrendingDown, Flame, BarChart2 } from "lucide-react";
import type { Video } from "@/lib/mockData";
import VideoAnalyticsPopup from "./VideoAnalyticsPopup";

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

export default function VideoCard({ video }: { video: Video }) {
  const [showPopup, setShowPopup] = useState(false);
  const engagementRate = ((video.likes + video.comments) / video.views * 100).toFixed(1);

  return (
    <>
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden group flex flex-col">
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=480&q=80";
            }}
          />
          <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-medium px-1.5 py-0.5 rounded-md">
            {video.duration}
          </span>
          {video.trending && (
            <span className="absolute top-2 left-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
              <Flame size={9} /> Hot
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 leading-snug mb-3">
            {video.title}
          </h4>

          <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-3">
            <span className="flex items-center gap-1">
              <Eye size={12} className="text-gray-400" />{fmt(video.views)}
            </span>
            <span className="flex items-center gap-1">
              <ThumbsUp size={12} className="text-gray-400" />{fmt(video.likes)}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle size={12} className="text-gray-400" />{fmt(video.comments)}
            </span>
          </div>

          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] text-gray-400">{timeAgo(video.publishedAt)}</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-medium px-2 py-0.5 rounded-full">
                {engagementRate}% eng.
              </span>
              <span className={`flex items-center gap-0.5 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                video.viewsGrowth >= 0 ? "bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400" : "bg-red-50 dark:bg-red-950 text-red-500 dark:text-red-400"
              }`}>
                {video.viewsGrowth >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                {video.viewsGrowth > 0 ? "+" : ""}{video.viewsGrowth}%
              </span>
            </div>
          </div>

          {/* View Analytics button */}
          <button
            onClick={() => setShowPopup(true)}
            className="mt-auto w-full flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-red-500 dark:text-red-400 border border-red-200 dark:border-red-900 rounded-xl hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
          >
            <BarChart2 size={13} />
            View Analytics
          </button>
        </div>
      </div>

      {showPopup && <VideoAnalyticsPopup video={video} onClose={() => setShowPopup(false)} />}
    </>
  );
}
