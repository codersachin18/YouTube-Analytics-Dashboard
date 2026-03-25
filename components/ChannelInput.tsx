"use client";
import { useState } from "react";
import { Search, Link2, Loader2, X, RefreshCw } from "lucide-react";

type Props = {
  onAnalyze: (url: string) => void;
  loading: boolean;
  compact?: boolean; // compact = re-analyze bar after data loaded
};

const EXAMPLE_URLS = [
  { label: "@MrBeast", url: "https://youtube.com/@MrBeast" },
  { label: "@mkbhd", url: "https://youtube.com/@mkbhd" },
  { label: "@veritasium", url: "https://youtube.com/@veritasium" },
];

export default function ChannelInput({ onAnalyze, loading, compact = false }: Props) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) onAnalyze(url.trim());
  };

  // Compact re-analyze bar shown after data is loaded
  if (compact) {
    return (
      <form
        onSubmit={handleSubmit}
        className="flex gap-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm px-4 py-3"
      >
        <div className="flex-1 relative">
          <Link2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Analyze another channel..."
            className="w-full pl-8 pr-8 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400/20 focus:border-red-400 transition-all placeholder:text-gray-400 text-gray-800 dark:text-gray-200"
          />
          {url && (
            <button type="button" onClick={() => setUrl("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X size={13} />
            </button>
          )}
        </div>
        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm shadow-red-200"
        >
          {loading ? <Loader2 size={13} className="animate-spin" /> : <RefreshCw size={13} />}
          Re-analyze
        </button>
      </form>
    );
  }

  // Full hero input — shown only on fresh load
  return (
    <div className="flex flex-col items-center justify-center py-10 lg:py-16 px-4 lg:px-6">
      {/* Icon */}
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center mb-6 shadow-lg shadow-red-200 dark:shadow-red-900">
        <Search size={28} className="text-white" />
      </div>

      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">
        Analyze Competitor Channel
      </h2>
      <p className="text-sm text-gray-400 mb-8 text-center max-w-sm">
        Paste any YouTube channel URL to instantly see what&apos;s crushing it
      </p>

      {/* Input + button */}
      <form onSubmit={handleSubmit} className="w-full max-w-xl flex gap-3">
        <div className="flex-1 relative">
          <Link2 size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://youtube.com/@channelname"
            className="w-full pl-9 pr-9 py-3 text-sm bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400/30 focus:border-red-400 transition-all placeholder:text-gray-400 text-gray-800 dark:text-gray-200 shadow-sm"
          />
          {url && (
            <button type="button" onClick={() => setUrl("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X size={14} />
            </button>
          )}
        </div>
        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white text-sm font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 shadow-md shadow-red-200 dark:shadow-red-900"
        >
          {loading ? (
            <><Loader2 size={15} className="animate-spin" /> Analyzing...</>
          ) : (
            <><Search size={15} /> Analyze</>
          )}
        </button>
      </form>

      {/* Try examples */}
      <div className="flex items-center gap-2 mt-4 flex-wrap justify-center">
        <span className="text-xs text-gray-400">Try:</span>
        {EXAMPLE_URLS.map(({ label, url: exUrl }) => (
          <button
            key={label}
            onClick={() => setUrl(exUrl)}
            className="text-xs text-red-500 hover:text-red-600 font-medium hover:underline transition-colors"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
