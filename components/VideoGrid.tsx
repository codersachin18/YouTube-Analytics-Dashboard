"use client";
import { useState } from "react";
import { SlidersHorizontal, Download, Search, ArrowUpDown } from "lucide-react";
import VideoCard from "./VideoCard";
import type { Video, ChannelData } from "@/lib/mockData";

type SortKey = "views" | "likes" | "comments" | "publishedAt" | "viewsGrowth";
type FilterKey = "all" | "trending" | "growing" | "declining";

const SORT_OPTIONS: { label: string; value: SortKey }[] = [
  { label: "Most Views", value: "views" },
  { label: "Most Likes", value: "likes" },
  { label: "Most Comments", value: "comments" },
  { label: "Newest", value: "publishedAt" },
  { label: "Growth %", value: "viewsGrowth" },
];

const FILTER_OPTIONS: { label: string; value: FilterKey }[] = [
  { label: "All Videos", value: "all" },
  { label: "Trending", value: "trending" },
  { label: "Growing", value: "growing" },
  { label: "Declining", value: "declining" },
];

function fmt(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

function exportDoc(videos: Video[], channel: ChannelData) {
  const lines = [
    "TUBEINSIGHT — VIDEO PERFORMANCE REPORT",
    "========================================",
    `Channel: ${channel.name} (${channel.handle})`,
    `Generated: ${new Date().toLocaleDateString("en-US", { dateStyle: "full" })}`,
    `Total Videos Analyzed: ${videos.length}`,
    "",
    "CHANNEL OVERVIEW",
    "----------------",
    `Subscribers:   ${fmt(channel.subscribers)}`,
    `Total Views:   ${fmt(channel.totalViews)}`,
    `Total Videos:  ${channel.totalVideos}`,
    `Country:       ${channel.country}`,
    "",
    "VIDEO PERFORMANCE DATA",
    "----------------------",
    ...videos.map((v, i) => [
      `${i + 1}. ${v.title}`,
      `   Views:       ${fmt(v.views)}`,
      `   Likes:       ${fmt(v.likes)}`,
      `   Comments:    ${fmt(v.comments)}`,
      `   Growth:      ${v.viewsGrowth > 0 ? "+" : ""}${v.viewsGrowth}%`,
      `   Published:   ${new Date(v.publishedAt).toLocaleDateString("en-US", { dateStyle: "long" })}`,
      `   Duration:    ${v.duration}`,
      `   Category:    ${v.category}`,
      `   Keywords:    ${v.keywords.join(", ")}`,
      `   Trending:    ${v.trending ? "Yes" : "No"}`,
      "",
    ].join("\n")),
    "---",
    "Report by TubeInsight | tubeinsight.app",
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${channel.name.replace(/\s+/g, "_")}_video_report.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function VideoGrid({ videos, channel }: { videos: Video[]; channel: ChannelData }) {
  const [sort, setSort] = useState<SortKey>("views");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [search, setSearch] = useState("");

  const filtered = videos
    .filter((v) => {
      if (filter === "trending") return v.trending;
      if (filter === "growing") return v.viewsGrowth > 0;
      if (filter === "declining") return v.viewsGrowth < 0;
      return true;
    })
    .filter((v) => v.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "publishedAt")
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      return (b[sort] as number) - (a[sort] as number);
    });

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Latest Video Performance</h3>
          <p className="text-xs text-gray-400 mt-0.5">{filtered.length} videos</p>
        </div>
        <button
          onClick={() => exportDoc(filtered, channel)}
          className="flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-red-500 border border-gray-200 dark:border-gray-700 hover:border-red-300 rounded-lg px-3 py-1.5 transition-all"
        >
          <Download size={13} />
          Export Data
        </button>
      </div>

      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 mb-5">
        <div className="relative flex-1 min-w-[160px]">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search videos..."
            className="w-full pl-8 pr-3 py-2 text-xs bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400/20 focus:border-red-400 transition-all text-gray-800 dark:text-gray-200 placeholder:text-gray-400"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <SlidersHorizontal size={13} className="text-gray-400" />
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                filter === opt.value
                  ? "bg-red-500 text-white shadow-sm"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <ArrowUpDown size={13} className="text-gray-400" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="text-xs bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-2 py-1.5 focus:outline-none text-gray-600 dark:text-gray-300"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-400 text-sm">No videos match your filters.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
}
