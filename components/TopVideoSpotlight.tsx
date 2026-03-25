import { Eye, ThumbsUp, MessageCircle, Flame, TrendingUp } from "lucide-react";
import type { Video } from "@/lib/mockData";

function fmt(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

type Props = { video: Video; onViewAll?: () => void };

export default function TopVideoSpotlight({ video, onViewAll }: Props) {
  const videoUrl = `https://www.youtube.com/watch?v=${video.id}`;

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
      <div className="p-5 pb-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Top Video</h3>
          {onViewAll && (
            <button onClick={onViewAll} className="text-xs text-red-500 hover:text-red-600 font-medium transition-colors">
              See All
            </button>
          )}
        </div>
      </div>

      <a href={videoUrl} target="_blank" rel="noopener noreferrer" className="block mx-5 rounded-xl overflow-hidden aspect-video bg-gray-100 dark:bg-gray-800 mb-4 relative group">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=480&q=80"; }}
        />
        {video.trending && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
            <Flame size={11} /> Trending
          </span>
        )}
        <span className="absolute bottom-3 right-3 bg-black/75 text-white text-xs font-medium px-2 py-0.5 rounded-md">{video.duration}</span>
      </a>

      <div className="px-5 pb-5">
        <a href={videoUrl} target="_blank" rel="noopener noreferrer" className="block text-sm font-semibold text-gray-900 dark:text-white mb-3 line-clamp-2 hover:text-red-500 transition-colors">
          {video.title}
        </a>
        <div className="space-y-2">
          {[
            { label: "Views",    value: fmt(video.views),    icon: Eye,           up: true },
            { label: "Likes",    value: fmt(video.likes),    icon: ThumbsUp,      up: true },
            { label: "Comments", value: fmt(video.comments), icon: MessageCircle, up: true },
            { label: "Growth",   value: `${video.viewsGrowth > 0 ? "+" : ""}${video.viewsGrowth}%`, icon: TrendingUp, up: video.viewsGrowth > 0 },
          ].map(({ label, value, icon: Icon, up }) => (
            <div key={label} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <Icon size={12} className="text-gray-400" />{label}
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-gray-800 dark:text-gray-200">{value}</span>
                <span className={`w-4 h-4 rounded-full flex items-center justify-center ${up ? "bg-green-500" : "bg-red-400"}`}>
                  <span className="text-white text-[8px]">{up ? "↑" : "↓"}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
