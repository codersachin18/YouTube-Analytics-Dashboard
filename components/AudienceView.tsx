"use client";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { Users, Globe, Smartphone, Monitor, Tablet, Tv } from "lucide-react";
import type { ChannelData } from "@/lib/mockData";

function fmt(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

const GENDER_COLORS = ["#3b82f6", "#ec4899", "#8b5cf6"];
const DEVICE_COLORS = ["#ef4444", "#8b5cf6", "#f59e0b", "#10b981"];
const AGE_COLOR = "#ef4444";

const DeviceIcon = ({ device }: { device: string }) => {
  const d = device.toLowerCase();
  if (d === "mobile") return <Smartphone size={14} className="text-red-500" />;
  if (d === "desktop") return <Monitor size={14} className="text-purple-500" />;
  if (d === "tablet") return <Tablet size={14} className="text-amber-500" />;
  return <Tv size={14} className="text-green-500" />;
};

export default function AudienceView({ channel }: { channel: ChannelData }) {
  const genderData = [
    { name: "Male", value: channel.audienceGender.male },
    { name: "Female", value: channel.audienceGender.female },
    { name: "Other", value: channel.audienceGender.other },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-1">
          <Users size={16} className="text-red-500" />
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Audience Insights</h2>
          <span className="text-xs bg-red-50 dark:bg-red-950 text-red-500 px-2 py-0.5 rounded-full font-medium ml-1">
            {channel.name}
          </span>
        </div>
        <p className="text-xs text-gray-400">Demographic breakdown of the competitor&apos;s audience</p>
      </div>

      {/* Countries + Age side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* Countries */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <Globe size={14} className="text-blue-500" />
            <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Top Countries</h3>
          </div>
          <div className="space-y-2.5">
            {channel.audienceCountries.map((c) => (
              <div key={c.code} className="flex items-center gap-3">
                <span className="text-xl leading-none w-7 flex-shrink-0">{c.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">{c.country}</span>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                      <span className="text-[10px] text-gray-400">{fmt(c.viewers)}</span>
                      <span className="text-xs font-bold text-gray-800 dark:text-gray-200 w-8 text-right">{c.percent}%</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-red-400 to-pink-500 transition-all duration-700"
                      style={{ width: `${c.percent}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Age distribution */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5 flex flex-col h-full">
          <div className="flex items-center gap-2 mb-4 flex-shrink-0">
            <Users size={14} className="text-purple-500" />
            <h3 className="text-sm font-semibold text-gray-800 dark:text-white">Age Distribution</h3>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channel.audienceAges} barCategoryGap="30%" margin={{ bottom: 8 }}>
                <CartesianGrid vertical={false} stroke="#f3f4f6" />
                <XAxis
                  dataKey="range"
                  axisLine={false}
                  tickLine={false}
                  height={42}
                  tick={(props) => {
                    const { x, y, payload } = props;
                    return (
                      <g transform={`translate(${x},${y})`}>
                        <text x={0} y={0} dy={14} textAnchor="middle" fill="#9ca3af" fontSize={9} fontWeight={500}>
                          Age
                        </text>
                        <text x={0} y={0} dy={26} textAnchor="middle" fill="#6b7280" fontSize={10} fontWeight={600}>
                          {payload.value}
                        </text>
                      </g>
                    );
                  }}
                />
                <YAxis
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                  width={32}
                />
                <Tooltip
                  contentStyle={{ background: "#fff", border: "1px solid #f3f4f6", borderRadius: 10, fontSize: 11 }}
                  formatter={(v) => [`${v}%`, "Audience"]}
                />
                <Bar dataKey="percent" fill={AGE_COLOR} radius={[6, 6, 0, 0]}>
                  {channel.audienceAges.map((_, i) => (
                    <Cell
                      key={i}
                      fill={i === 2 ? "#ef4444" : i === 1 ? "#f87171" : "#fca5a5"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Gender + Devices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Gender */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white mb-4">Gender Split</h3>
          <div className="flex items-center gap-6">
            <PieChart width={140} height={140}>
              <Pie data={genderData} cx={65} cy={65} innerRadius={40} outerRadius={65} dataKey="value" paddingAngle={3}>
                {genderData.map((_, i) => (
                  <Cell key={i} fill={GENDER_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`, ""]} contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            </PieChart>
            <div className="space-y-3">
              {genderData.map((g, i) => (
                <div key={g.name} className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: GENDER_COLORS[i] }} />
                  <span className="text-xs text-gray-600 dark:text-gray-400">{g.name}</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white ml-auto">{g.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Devices */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white mb-4">Device Breakdown</h3>
          <div className="space-y-3">
            {channel.audienceDevices.map((d, i) => (
              <div key={d.device} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${DEVICE_COLORS[i]}20` }}>
                  <DeviceIcon device={d.device} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{d.device}</span>
                    <span className="text-xs font-bold text-gray-900 dark:text-white">{d.percent}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${d.percent}%`, background: DEVICE_COLORS[i] }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
