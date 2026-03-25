"use client";
import { X, Eye, ThumbsUp, MessageCircle, Clock, MousePointer, Tag, TrendingUp, TrendingDown, Download } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import type { Video } from "@/lib/mockData";

function fmt(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

// Generate fake daily view data for the video
function genVideoViews(total: number) {
  const days = 14;
  const data = [];
  let remaining = total;
  for (let i = days; i >= 1; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const share = i === days ? 0.35 : 0.04 + Math.random() * 0.06;
    const v = Math.round(remaining * share * (1 / days) * days * 0.8);
    data.push({ date: label, views: Math.min(v, remaining) });
    remaining = Math.max(0, remaining - v);
  }
  return data;
}

function exportVideoDoc(video: Video) {
  const content = `
TUBEINSIGHT — VIDEO ANALYTICS REPORT
=====================================
Generated: ${new Date().toLocaleDateString("en-US", { dateStyle: "full" })}

VIDEO TITLE
-----------
${video.title}

PERFORMANCE METRICS
-------------------
Views:              ${fmt(video.views)}
Likes:              ${fmt(video.likes)}
Comments:           ${fmt(video.comments)}
Avg View Duration:  ${video.avgViewDuration}
Impression CTR:     ${video.impressionCTR}%
Engagement Rate:    ${((video.likes + video.comments) / video.views * 100).toFixed(2)}%
Growth:             ${video.viewsGrowth > 0 ? "+" : ""}${video.viewsGrowth}%
Category:           ${video.category}
Published:          ${new Date(video.publishedAt).toLocaleDateString("en-US", { dateStyle: "long" })}
Duration:           ${video.duration}

KEYWORDS USED
-------------
${video.keywords.map((k) => `• ${k}`).join("\n")}

INSIGHTS
--------
• This video is categorized as a "${video.category}" — ${
    video.category === "Tutorial"
      ? "tutorials consistently outperform other formats on this channel."
      : video.category === "Challenge"
      ? "challenge videos drive high engagement and shareability."
      : "this format shows solid performance metrics."
  }
• Impression CTR of ${video.impressionCTR}% is ${video.impressionCTR > 6 ? "above" : "below"} the channel average of 6.2%.
• Engagement rate of ${((video.likes + video.comments) / video.views * 100).toFixed(2)}% indicates ${
    (video.likes + video.comments) / video.views > 0.04 ? "strong" : "moderate"
  } audience interaction.

RECOMMENDATIONS
---------------
• ${video.viewsGrowth > 20 ? "Replicate this format — strong growth signal." : "Consider A/B testing the thumbnail for better CTR."}
• ${video.impressionCTR > 7 ? "Thumbnail and title are highly effective." : "Optimize title with stronger hook words."}
• Keywords like "${video.keywords[0]}" and "${video.keywords[1]}" are driving discovery.

---
Report by TubeInsight | tubeinsight.app
  `.trim();

  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${video.title.slice(0, 40).replace(/[^a-z0-9]/gi, "_")}_analytics.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

type Props = { video: Video; onClose: () => void };

export default function VideoAnalyticsPopup({ video, onClose }: Props) {
  const chartData = genVideoViews(video.views);
  const engRate = ((video.likes + video.comments) / video.views * 100).toFixed(2);

  const stats = [
    { icon: Eye, label: "Total Views", value: fmt(video.views), color: "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400", iconColor: "text-blue-500" },
    { icon: ThumbsUp, label: "Likes", value: fmt(video.likes), color: "bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400", iconColor: "text-green-500" },
    { icon: MessageCircle, label: "Comments", value: fmt(video.comments), color: "bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400", iconColor: "text-purple-500" },
    { icon: Clock, label: "Est. Watch Time", value: video.avgViewDuration !== "—" ? video.avgViewDuration : "—", color: "bg-orange-50 dark:bg-orange-950 text-orange-600 dark:text-orange-400", iconColor: "text-orange-500" },
    { icon: MousePointer, label: "Est. CTR", value: video.impressionCTR > 0 ? `${video.impressionCTR}%` : "—", color: "bg-pink-50 dark:bg-pink-950 text-pink-600 dark:text-pink-400", iconColor: "text-pink-500" },
    { icon: TrendingUp, label: "Engagement Rate", value: `${engRate}%`, color: "bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400", iconColor: "text-teal-500" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-gray-100 dark:border-gray-800">
          <div className="flex-1 pr-4">
            <p className="text-xs text-red-500 font-semibold uppercase tracking-wide mb-1">Video Analytics</p>
            <h2 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-2">{video.title}</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex-shrink-0">
            <X size={15} className="text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Stats grid */}
          <div className="grid grid-cols-3 gap-3">
            {stats.map(({ icon: Icon, label, value, color, iconColor }) => (
              <div key={label} className={`rounded-xl p-3 ${color.split(" ").slice(0, 2).join(" ")}`}>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Icon size={13} className={iconColor} />
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">{label}</span>
                </div>
                <p className="text-base font-bold text-gray-900 dark:text-white">{value}</p>
              </div>
            ))}
          </div>

          {/* Views chart */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-3">Views Over Last 14 Days</p>
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="vg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#e5e7eb" strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} interval={2} />
                <YAxis tickFormatter={fmt} tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={32} />
                <Tooltip
                  contentStyle={{ background: "#fff", border: "1px solid #f3f4f6", borderRadius: 10, fontSize: 11 }}
                  formatter={(v) => [fmt(Number(v)), "Views"]}
                />
                <Area type="monotone" dataKey="views" stroke="#ef4444" strokeWidth={2} fill="url(#vg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Keywords */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <Tag size={13} className="text-gray-400" />
              <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">Keywords Used</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {video.keywords.map((kw) => (
                <span key={kw} className="text-xs bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900 px-3 py-1 rounded-full font-medium">
                  {kw}
                </span>
              ))}
            </div>
          </div>

          {/* Growth indicator */}
          <div className={`flex items-center gap-3 rounded-xl p-3 ${video.viewsGrowth >= 0 ? "bg-green-50 dark:bg-green-950" : "bg-red-50 dark:bg-red-950"}`}>
            {video.viewsGrowth >= 0 ? (
              <TrendingUp size={18} className="text-green-500 flex-shrink-0" />
            ) : (
              <TrendingDown size={18} className="text-red-500 flex-shrink-0" />
            )}
            <div>
              <p className={`text-sm font-bold ${video.viewsGrowth >= 0 ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"}`}>
                {video.viewsGrowth > 0 ? "+" : ""}{video.viewsGrowth}% growth vs. channel average
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {video.viewsGrowth >= 20
                  ? "Exceptional performance — replicate this format"
                  : video.viewsGrowth >= 0
                  ? "Solid performance — on par with channel average"
                  : "Below average — consider thumbnail/title optimization"}
              </p>
            </div>
          </div>

          {/* Export button */}
          <button
            onClick={() => exportVideoDoc(video)}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-red-500 to-pink-600 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-sm shadow-red-200"
          >
            <Download size={15} />
            Export Analytics Report
          </button>
        </div>
      </div>
    </div>
  );
}
