import { TrendingUp, TrendingDown, Users, Eye, Video } from "lucide-react";
import type { ChannelData } from "@/lib/mockData";

function pct(a: number, b: number) {
  if (!b) return "0%";
  return ((a / b) * 100).toFixed(1) + "%";
}

export default function ChannelAnalyticsPanel({ channel }: { channel: ChannelData }) {
  const videos = channel.videos;
  const totalLikes = videos.reduce((s, v) => s + v.likes, 0);
  const totalViews = videos.reduce((s, v) => s + v.views, 0);
  const engRate = totalViews ? ((totalLikes / totalViews) * 100).toFixed(1) + "%" : "—";

  const growingCount = videos.filter(v => v.viewsGrowth > 0).length;
  const subGrowthEst = channel.subscribers > 0
    ? "+" + ((channel.subscribers / Math.max(channel.totalVideos, 1)) * 0.002).toFixed(0) + "/day"
    : "—";

  const metrics = [
    {
      icon: Users, label: "Subscribers",
      value: subGrowthEst, sub: "estimated daily",
      up: true, bg: "bg-green-50 dark:bg-green-950", iconColor: "text-green-500",
    },
    {
      icon: Eye, label: "Engagement Rate",
      value: engRate, sub: "likes / views",
      up: parseFloat(engRate) >= 3, bg: "bg-blue-50 dark:bg-blue-950", iconColor: "text-blue-500",
    },
    {
      icon: Video, label: "Growing Videos",
      value: `${growingCount}/${videos.length}`, sub: "above avg views",
      up: growingCount > videos.length / 2, bg: "bg-yellow-50 dark:bg-yellow-950", iconColor: "text-yellow-500",
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Channel Analytics</h3>
      </div>
      <div className="space-y-2.5">
        {metrics.map(({ icon: Icon, label, value, sub, up, bg, iconColor }) => (
          <div key={label} className={`flex items-center justify-between rounded-xl px-4 py-3 ${bg}`}>
            <div className="flex items-center gap-2.5">
              <Icon size={15} className={iconColor} />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
            </div>
            <div className="flex items-center gap-1.5">
              {up ? <TrendingUp size={13} className="text-green-500" /> : <TrendingDown size={13} className="text-red-400" />}
              <span className={`text-xs font-semibold ${up ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"}`}>{value}</span>
              <span className="text-[10px] text-gray-400">{sub}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
