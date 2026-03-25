"use client";
import { useState } from "react";
import { Search, SlidersHorizontal, Flame, TrendingUp, Eye, Clock, ChevronDown } from "lucide-react";
import VideoCard from "./VideoCard";
import type { Video } from "@/lib/mockData";

type FilterKey = "all" | "trending" | "popular" | "most-viewed" | "recent";

const FILTERS: { key: FilterKey; label: string; icon: React.ElementType }[] = [
  { key: "all", label: "All Videos", icon: SlidersHorizontal },
  { key: "trending", label: "Trending", icon: Flame },
  { key: "popular", label: "Most Liked", icon: TrendingUp },
  { key: "most-viewed", label: "Most Viewed", icon: Eye },
  { key: "recent", label: "Recent", icon: Clock },
];

const PAGE_SIZE = 8; // 2 rows × 4 cards

export default function AllVideosView({ videos }: { videos: Video[] }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [page, setPage] = useState(1);

  const filtered = videos
    .filter((v) => v.title.toLowerCase().includes(search.toLowerCase()))
    .filter((v) => {
      if (filter === "trending") return v.trending;
      if (filter === "popular") return v.likes > 20000;
      if (filter === "most-viewed") return v.views > 500000;
      if (filter === "recent") {
        const diff = Date.now() - new Date(v.publishedAt).getTime();
        return diff < 60 * 86400000;
      }
      return true;
    })
    .sort((a, b) => {
      if (filter === "most-viewed") return b.views - a.views;
      if (filter === "popular") return b.likes - a.likes;
      if (filter === "recent") return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      return b.views - a.views;
    });

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
        <h2 className="text-sm font-bold text-gray-900 dark:text-white mb-4">All Videos</h2>

        {/* Search + filters in one row */}
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search videos..."
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400/20 focus:border-red-400 transition-all placeholder:text-gray-400 text-gray-800 dark:text-gray-200"
            />
          </div>

          {/* Filter pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {FILTERS.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => { setFilter(key); setPage(1); }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  filter === key
                    ? "bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-sm"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                <Icon size={12} />
                {label}
              </button>
            ))}
          </div>

          <span className="text-xs text-gray-400 ml-auto">{filtered.length} videos</span>
        </div>
      </div>

      {/* Grid — 4 per row */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-12 text-center text-gray-400 text-sm">
          No videos match your search.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            {visible.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center">
              <button
                onClick={() => setPage((p) => p + 1)}
                className="flex items-center gap-2 px-6 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-600 dark:text-gray-300 hover:border-red-300 hover:text-red-500 transition-all shadow-sm"
              >
                <ChevronDown size={15} />
                Load More ({filtered.length - visible.length} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
