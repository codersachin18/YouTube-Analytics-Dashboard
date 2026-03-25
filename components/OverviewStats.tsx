import { Users, Eye, Clock, Video } from "lucide-react";
import type { ChannelData } from "@/lib/mockData";

function fmt(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

export default function OverviewStats({ channel, timePeriod }: { channel: ChannelData; timePeriod: string }) {
  const totalVideoViews = channel.videos.reduce((s, v) => s + v.views, 0);
  const avgViews = channel.videos.length ? Math.round(totalVideoViews / channel.videos.length) : 0;
  const totalLikes = channel.videos.reduce((s, v) => s + v.likes, 0);
  const engRate = totalVideoViews ? ((totalLikes / totalVideoViews) * 100).toFixed(1) + "%" : "—";

  // Avg duration in minutes
  const avgDurMin = channel.videos.length
    ? Math.round(
        channel.videos.reduce((s, v) => {
          const parts = v.duration.split(":").map(Number);
          return s + (parts.length === 3 ? parts[0] * 60 + parts[1] : parts[0]);
        }, 0) / channel.videos.length
      )
    : 0;

  const growingCount = channel.videos.filter(v => v.viewsGrowth > 0).length;

  const stats = [
    {
      icon: Users, label: "Subscribers",
      value: fmt(channel.subscribers),
      sub: `${fmt(channel.totalVideos)} videos published`,
      up: true,
      bg: "bg-pink-50 dark:bg-pink-950", iconBg: "bg-pink-100 dark:bg-pink-900", iconColor: "text-pink-500",
    },
    {
      icon: Eye, label: "Total Views",
      value: fmt(channel.totalViews),
      sub: `Avg ${fmt(avgViews)} per video`,
      up: true,
      bg: "bg-purple-50 dark:bg-purple-950", iconBg: "bg-purple-100 dark:bg-purple-900", iconColor: "text-purple-500",
    },
    {
      icon: Clock, label: "Avg Duration",
      value: `${avgDurMin} min`,
      sub: `${channel.videos.length} videos analyzed`,
      up: null,
      bg: "bg-orange-50 dark:bg-orange-950", iconBg: "bg-orange-100 dark:bg-orange-900", iconColor: "text-orange-500",
    },
    {
      icon: Video, label: "Engagement",
      value: engRate,
      sub: `${growingCount}/${channel.videos.length} growing`,
      up: growingCount >= channel.videos.length / 2,
      bg: "bg-blue-50 dark:bg-blue-950", iconBg: "bg-blue-100 dark:bg-blue-900", iconColor: "text-blue-500",
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Overview</h3>
        <span className="text-[10px] text-gray-400 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded-full">{timePeriod}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {stats.map(({ icon: Icon, label, value, sub, up, bg, iconBg, iconColor }) => (
          <div key={label} className={`${bg} rounded-xl p-4`}>
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-6 h-6 rounded-lg ${iconBg} flex items-center justify-center`}>
                <Icon size={13} className={iconColor} />
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{label}</span>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white mb-1">{value}</p>
            <div className="flex items-center gap-1">
              {up === true  && <span className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center"><span className="text-white text-[8px]">↑</span></span>}
              {up === false && <span className="w-4 h-4 rounded-full bg-red-400 flex items-center justify-center"><span className="text-white text-[8px]">↓</span></span>}
              {up === null  && <span className="w-4 h-4 rounded-full bg-gray-400 flex items-center justify-center"><span className="text-white text-[8px]">→</span></span>}
              <span className="text-[10px] text-gray-500 dark:text-gray-400">{sub}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
