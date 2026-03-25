"use client";
import {
  BarChart2, TrendingUp, Flame, Clock, MessageCircle, Calendar,
  AlertTriangle, Trophy, Lightbulb, Eye, Tag, TrendingDown, Timer, Target,
} from "lucide-react";
import { useState } from "react";
import type { ChannelData } from "@/lib/mockData";
import type { Video } from "@/lib/mockData";
import VideoAnalyticsPopup from "./VideoAnalyticsPopup";

function fmt(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

export default function QuickAnalyticsView({ channel }: { channel: ChannelData }) {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const avgViews = Math.round(channel.videos.reduce((s, v) => s + v.views, 0) / channel.videos.length);
  const avgGrowth = (channel.videos.reduce((s, v) => s + v.viewsGrowth, 0) / channel.videos.length).toFixed(1);
  const avgEngagement = (
    channel.videos.reduce((s, v) => s + ((v.likes + v.comments) / v.views) * 100, 0) /
    channel.videos.length
  ).toFixed(1);

  const catMap: Record<string, number> = {};
  channel.videos.forEach((v) => { catMap[v.category] = (catMap[v.category] || 0) + v.views; });
  const bestCat = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0][0];

  const avgDurMin = Math.round(
    channel.videos.reduce((s, v) => {
      const parts = v.duration.split(":").map(Number);
      return s + (parts.length === 3 ? parts[0] * 60 + parts[1] : parts[0]);
    }, 0) / channel.videos.length
  );

  const topVideo = [...channel.videos].sort((a, b) => b.views - a.views)[0];
  const top3Videos = [...channel.videos].sort((a, b) => b.views - a.views).slice(0, 3);
  const weakVideos = channel.videos.filter((v) => v.viewsGrowth < 0);

  const highlights = [
    { icon: BarChart2, label: "Avg Views", value: fmt(avgViews), bg: "bg-blue-50 dark:bg-blue-950", iconColor: "text-blue-500" },
    { icon: TrendingUp, label: "Growth Rate", value: `+${avgGrowth}%`, bg: "bg-green-50 dark:bg-green-950", iconColor: "text-green-500" },
    { icon: Flame, label: "Best Format", value: bestCat, bg: "bg-orange-50 dark:bg-orange-950", iconColor: "text-orange-500" },
    { icon: Clock, label: "Avg Duration", value: `${avgDurMin} min`, bg: "bg-purple-50 dark:bg-purple-950", iconColor: "text-purple-500" },
    { icon: MessageCircle, label: "Engagement", value: `${avgEngagement}%`, bg: "bg-pink-50 dark:bg-pink-950", iconColor: "text-pink-500" },
    { icon: Calendar, label: "Upload Freq.", value: "2/week", bg: "bg-teal-50 dark:bg-teal-950", iconColor: "text-teal-500" },
  ];

  const tutorialAvg =
    channel.videos.filter((v) => v.category === "Tutorial").reduce((s, v) => s + v.views, 0) /
    Math.max(1, channel.videos.filter((v) => v.category === "Tutorial").length);
  const otherAvg =
    channel.videos.filter((v) => v.category !== "Tutorial").reduce((s, v) => s + v.views, 0) /
    Math.max(1, channel.videos.filter((v) => v.category !== "Tutorial").length);
  const tutorialMultiplier = (tutorialAvg / Math.max(1, otherAvg)).toFixed(1);

  const longVideos = channel.videos.filter((v) => {
    const parts = v.duration.split(":").map(Number);
    const mins = parts.length === 3 ? parts[0] * 60 + parts[1] : parts[0];
    return mins >= 15 && mins <= 25;
  });
  const longAvgViews = longVideos.length
    ? Math.round(longVideos.reduce((s, v) => s + v.views, 0) / longVideos.length)
    : 0;

  const contentPatterns = [
    {
      icon: BarChart2,
      iconColor: "text-red-500",
      text: `${bestCat}s perform ${tutorialMultiplier}x better than other video types`,
      highlight: true,
    },
    {
      icon: Timer,
      iconColor: "text-blue-500",
      text: `Videos between 15–25 min get highest retention (avg ${fmt(longAvgViews)} views)`,
      highlight: false,
    },
    {
      icon: Flame,
      iconColor: "text-orange-500",
      text: `Challenge & project videos drive ${channel.videos.filter((v) => v.category === "Challenge").length > 0 ? "2x" : "high"} engagement and shareability`,
      highlight: false,
    },
    {
      icon: Tag,
      iconColor: "text-purple-500",
      text: `Top keywords: ${[...new Set(channel.videos.flatMap((v) => v.keywords))].slice(0, 4).join(", ")}`,
      highlight: false,
    },
  ];

  const weakPoints = [
    { icon: TrendingDown, text: `${weakVideos.length} video${weakVideos.length !== 1 ? "s" : ""} underperforming — short videos (<10 min) show lower retention` },
    { icon: Timer, text: "Upload gaps reduce engagement — consistency is key for algorithm growth" },
    { icon: Target, text: "Comparison videos underperform vs. tutorials — audience prefers learning content" },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-1">
          <BarChart2 size={16} className="text-red-500" />
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Quick Analytics</h2>
          <span className="text-xs bg-red-50 dark:bg-red-950 text-red-500 px-2 py-0.5 rounded-full font-medium ml-1">
            {channel.name}
          </span>
        </div>
        <p className="text-xs text-gray-400">Instant competitor intelligence — no setup needed</p>
      </div>

      {/* Key Highlights */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={14} className="text-red-500" />
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Key Highlights</h3>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {highlights.map(({ icon: Icon, label, value, bg, iconColor }) => (
            <div key={label} className={`rounded-xl p-4 ${bg}`}>
              <div className="flex items-center gap-2 mb-2">
                <Icon size={14} className={iconColor} />
                <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wide">
                  {label}
                </span>
              </div>
              <p className="text-base font-bold text-gray-900 dark:text-white">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Content Patterns + Weak Points — side by side on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Content Patterns */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb size={14} className="text-amber-500" />
            <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Content Patterns</h3>
            <span className="text-[10px] bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-full font-semibold ml-1">
              IMPORTANT
            </span>
          </div>
          <div className="space-y-2.5">
            {contentPatterns.map(({ icon: Icon, iconColor, text, highlight }, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 p-3 rounded-xl ${
                  highlight
                    ? "bg-red-50 dark:bg-red-950 border border-red-100 dark:border-red-900"
                    : "bg-gray-50 dark:bg-gray-800"
                }`}
              >
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${highlight ? "bg-red-100 dark:bg-red-900" : "bg-white dark:bg-gray-700"}`}>
                  <Icon size={12} className={iconColor} />
                </div>
                <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Weak Points */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={14} className="text-red-500" />
            <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Weak Points</h3>
          </div>
          <div className="space-y-2.5">
            {weakPoints.map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-950 border border-red-100 dark:border-red-900 rounded-xl">
                <div className="w-6 h-6 rounded-lg bg-red-100 dark:bg-red-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon size={12} className="text-red-500" />
                </div>
                <p className="text-xs text-red-700 dark:text-red-300 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Performing Videos */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <Trophy size={14} className="text-yellow-500" />
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Top Performing Videos</h3>
        </div>
        <div className="space-y-4">
          {top3Videos.map((v, idx) => (
            <div key={v.id} className="flex gap-3">
              {/* Rank badge */}
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 ${
                idx === 0 ? "bg-yellow-100 dark:bg-yellow-950 text-yellow-600 dark:text-yellow-400" :
                idx === 1 ? "bg-gray-100 dark:bg-gray-800 text-gray-500" :
                "bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400"
              }`}>
                {idx + 1}
              </div>
              {/* Thumbnail */}
              <a
                href={`https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-28 h-16 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 flex-shrink-0 group"
              >
                <img src={v.thumbnail} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" />
              </a>
              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-900 dark:text-white line-clamp-2 mb-1.5">{v.title}</p>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  <span className="flex items-center gap-1 text-[10px] bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full font-medium">
                    <Eye size={9} /> {fmt(v.views)}
                  </span>
                  <span className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    v.viewsGrowth >= 0 ? "bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400" : "bg-red-50 dark:bg-red-950 text-red-500 dark:text-red-400"
                  }`}>
                    <TrendingUp size={9} /> {v.viewsGrowth > 0 ? "+" : ""}{v.viewsGrowth}%
                  </span>
                  <span className="flex items-center gap-1 text-[10px] bg-orange-50 dark:bg-orange-950 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded-full font-medium">
                    <Flame size={9} /> {v.category}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedVideo(v)}
                  className="flex items-center gap-1 text-[10px] font-semibold text-red-500 dark:text-red-400 border border-red-200 dark:border-red-900 px-2.5 py-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
                >
                  <BarChart2 size={10} />
                  View Analytics
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <VideoAnalyticsPopup video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      )}
    </div>
  );
}
