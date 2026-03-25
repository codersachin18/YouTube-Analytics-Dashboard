import { Trophy, Users, Eye, Star, Video } from "lucide-react";
import type { ChannelData } from "@/lib/mockData";

function fmt(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(0) + "K";
  return n.toString();
}

function timeAgo(dateStr: string) {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  const years = Math.floor(days / 365);
  if (years > 0) return `${years}yr ago`;
  if (days > 30) return `${Math.floor(days / 30)}mo ago`;
  if (days > 0) return `${days}d ago`;
  return "Today";
}

export default function AchievementsPanel({ channel }: { channel: ChannelData }) {
  const topVideo = [...channel.videos].sort((a, b) => b.views - a.views)[0];

  const milestones = [
    {
      icon: Users,
      iconBg: "bg-pink-100 dark:bg-pink-950",
      iconColor: "text-pink-500",
      title: `${fmt(channel.subscribers)} Subscribers`,
      time: timeAgo(channel.joinedDate),
      desc: `Channel has grown to ${fmt(channel.subscribers)} subscribers`,
    },
    {
      icon: Eye,
      iconBg: "bg-blue-100 dark:bg-blue-950",
      iconColor: "text-blue-500",
      title: `${fmt(channel.totalViews)} Total Views`,
      time: "All time",
      desc: `Accumulated across ${fmt(channel.totalVideos)} published videos`,
    },
    ...(topVideo ? [{
      icon: Star,
      iconBg: "bg-yellow-100 dark:bg-yellow-950",
      iconColor: "text-yellow-500",
      title: "Top Video",
      time: timeAgo(topVideo.publishedAt),
      desc: topVideo.title,
    }] : []),
    {
      icon: Video,
      iconBg: "bg-purple-100 dark:bg-purple-950",
      iconColor: "text-purple-500",
      title: `${fmt(channel.totalVideos)} Videos Published`,
      time: `Since ${new Date(channel.joinedDate).getFullYear() || "—"}`,
      desc: "Consistent content creator",
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Trophy size={14} className="text-yellow-500" />
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Channel Milestones</h3>
        </div>
      </div>
      <div className="space-y-3">
        {milestones.map((a, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className={`w-9 h-9 rounded-xl ${a.iconBg} flex items-center justify-center flex-shrink-0`}>
              <a.icon size={16} className={a.iconColor} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-gray-800 dark:text-white truncate">{a.title}</p>
                <span className="text-[10px] text-gray-400 flex-shrink-0">{a.time}</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-0.5 line-clamp-1">{a.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
