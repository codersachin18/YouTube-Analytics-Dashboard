"use client";
import { useState, useMemo } from "react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Legend,
} from "recharts";
import { BarChart2, TrendingUp, Eye, Users, ThumbsUp, MousePointer, Play } from "lucide-react";
import type { ChannelData } from "@/lib/mockData";

function fmt(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

type Metric = "views" | "impressions" | "subscribers" | "likes";
type Range = "3months" | "6months" | "1year";

const METRICS: { key: Metric; label: string; icon: React.ElementType; color: string; gradient: string }[] = [
  { key: "views", label: "Views", icon: Eye, color: "#ef4444", gradient: "rgba(239,68,68,0.15)" },
  { key: "impressions", label: "Impressions", icon: MousePointer, color: "#8b5cf6", gradient: "rgba(139,92,246,0.15)" },
  { key: "subscribers", label: "Subscribers", icon: Users, color: "#10b981", gradient: "rgba(16,185,129,0.15)" },
  { key: "likes", label: "Likes", icon: ThumbsUp, color: "#f59e0b", gradient: "rgba(245,158,11,0.15)" },
];

const RANGES: { key: Range; label: string; days: number }[] = [
  { key: "3months", label: "3 Months", days: 90 },
  { key: "6months", label: "6 Months", days: 180 },
  { key: "1year", label: "1 Year", days: 365 },
];

// Generate extended mock data
function genData(days: number) {
  const data = [];
  for (let i = days; i >= 1; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const base = 120000 + Math.sin(i / 15) * 40000 + Math.random() * 60000;
    data.push({
      date: label,
      views: Math.round(base),
      impressions: Math.round(base * 6.1 + Math.random() * 30000),
      subscribers: Math.round(600 + Math.random() * 2000),
      likes: Math.round(base * 0.038 + Math.random() * 800),
    });
  }
  return data;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-xl shadow-xl p-3 text-xs">
      <p className="font-semibold text-gray-700 dark:text-gray-300 mb-2">{label}</p>
      {payload.map((p: { color: string; name: string; value: number }) => (
        <div key={p.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
          <span className="text-gray-500 dark:text-gray-400 capitalize">{p.name}:</span>
          <span className="font-semibold text-gray-800 dark:text-gray-200">{fmt(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

export default function AnalyticsView({ channel }: { channel: ChannelData }) {
  const [selectedMetrics, setSelectedMetrics] = useState<Metric[]>(["views", "impressions"]);
  const [range, setRange] = useState<Range>("3months");
  const [analyzed, setAnalyzed] = useState(false);

  const rangeObj = RANGES.find((r) => r.key === range)!;
  const allData = useMemo(() => genData(rangeObj.days), [range]);

  // Sample to ~60 points max for readability
  const step = Math.max(1, Math.floor(allData.length / 60));
  const chartData = analyzed
    ? allData.filter((_, i) => i % step === 0)
    : allData.filter((_, i) => i % step === 0).map((d) => ({
        ...d,
        views: Math.round(Math.random() * 30000 + 5000),
        impressions: Math.round(Math.random() * 80000 + 10000),
        subscribers: Math.round(Math.random() * 200 + 50),
        likes: Math.round(Math.random() * 1000 + 100),
      }));

  const toggleMetric = (m: Metric) => {
    setSelectedMetrics((prev) =>
      prev.includes(m) ? (prev.length > 1 ? prev.filter((x) => x !== m) : prev) : [...prev, m]
    );
  };

  // Summary cards
  const totals = analyzed
    ? {
        views: allData.reduce((s, d) => s + d.views, 0),
        impressions: allData.reduce((s, d) => s + d.impressions, 0),
        subscribers: allData.reduce((s, d) => s + d.subscribers, 0),
        likes: allData.reduce((s, d) => s + d.likes, 0),
      }
    : { views: 0, impressions: 0, subscribers: 0, likes: 0 };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-1">
          <BarChart2 size={16} className="text-red-500" />
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Channel Analytics</h2>
          <span className="text-xs bg-red-50 dark:bg-red-950 text-red-500 px-2 py-0.5 rounded-full font-medium ml-1">
            {channel.name}
          </span>
        </div>
        <p className="text-xs text-gray-400 mb-5">Select metrics and time range, then click Analyze</p>

        {/* Controls row */}
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          {/* Metric toggles */}
          <div className="flex items-center gap-2 flex-wrap">
            {METRICS.map(({ key, label, icon: Icon, color }) => (
              <button
                key={key}
                onClick={() => toggleMetric(key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  selectedMetrics.includes(key)
                    ? "text-white border-transparent shadow-sm"
                    : "bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:border-gray-300"
                }`}
                style={selectedMetrics.includes(key) ? { background: color, borderColor: color } : {}}
              >
                <Icon size={12} />
                {label}
              </button>
            ))}
          </div>

          {/* Range */}
          <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1 gap-0.5 sm:ml-auto">
            {RANGES.map((r) => (
              <button
                key={r.key}
                onClick={() => { setRange(r.key); setAnalyzed(false); }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  range === r.key
                    ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          {/* Analyze btn */}
          <button
            onClick={() => setAnalyzed(true)}
            className="flex items-center justify-center gap-1.5 px-4 py-2 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-bold rounded-xl hover:opacity-90 transition-opacity shadow-sm shadow-red-200"
          >
            <Play size={12} />
            Analyze
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-semibold text-gray-800 dark:text-white">
            {analyzed ? `Last ${rangeObj.label} Performance` : "Configure filters and click Analyze"}
          </p>
          {!analyzed && (
            <span className="text-xs text-gray-400 bg-gray-50 dark:bg-gray-800 px-3 py-1 rounded-full">
              Preview mode
            </span>
          )}
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={chartData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
            <defs>
              {METRICS.map(({ key, color, gradient }) => (
                <linearGradient key={key} id={`grad_${key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid vertical={false} stroke="#f3f4f6" strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} interval={Math.floor(chartData.length / 8)} />
            <YAxis tickFormatter={fmt} tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={36} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 12 }} />
            {METRICS.filter((m) => selectedMetrics.includes(m.key)).map(({ key, color }) => (
              <Area
                key={key}
                type="monotone"
                dataKey={key}
                stroke={color}
                strokeWidth={analyzed ? 2 : 1}
                fill={`url(#grad_${key})`}
                strokeOpacity={analyzed ? 1 : 0.4}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0 }}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {METRICS.map(({ key, label, icon: Icon, color }) => (
          <div key={key} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
                <Icon size={14} style={{ color }} />
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{label}</span>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {analyzed ? fmt(totals[key]) : <span className="text-gray-300 dark:text-gray-700">—</span>}
            </p>
            {analyzed && (
              <p className="text-[10px] text-gray-400 mt-0.5">Total over {rangeObj.label.toLowerCase()}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
