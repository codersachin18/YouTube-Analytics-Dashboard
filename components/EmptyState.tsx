import { Search, TrendingUp, BarChart2, Flame, Download, Zap } from "lucide-react";

const features = [
  { icon: BarChart2, label: "View Analytics", color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950" },
  { icon: Flame, label: "Trending Videos", color: "text-orange-500", bg: "bg-orange-50 dark:bg-orange-950" },
  { icon: TrendingUp, label: "Growth Charts", color: "text-green-500", bg: "bg-green-50 dark:bg-green-950" },
  { icon: Download, label: "Export Data", color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-950" },
  { icon: Zap, label: "Instant Results", color: "text-red-500", bg: "bg-red-50 dark:bg-red-950" },
];

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-red-100 to-pink-100 dark:from-red-950 dark:to-pink-950 flex items-center justify-center">
          <Search size={36} className="text-red-400" />
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
          <TrendingUp size={14} className="text-blue-500" />
        </div>
        <div className="absolute -bottom-2 -left-2 w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
          <BarChart2 size={14} className="text-purple-500" />
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        Analyze Any YouTube Channel
      </h2>
      <p className="text-sm text-gray-400 max-w-sm leading-relaxed mb-8">
        Paste a competitor&apos;s YouTube channel URL above to instantly see their top performing
        videos, growth trends, and engagement metrics.
      </p>

      <div className="flex flex-wrap justify-center gap-2">
        {features.map(({ icon: Icon, label, color, bg }) => (
          <span
            key={label}
            className={`flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full px-3 py-1.5`}
          >
            <span className={`w-4 h-4 rounded-full ${bg} flex items-center justify-center`}>
              <Icon size={9} className={color} />
            </span>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
