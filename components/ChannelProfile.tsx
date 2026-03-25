import { MapPin, Calendar, ExternalLink, BadgeCheck } from "lucide-react";
import type { ChannelData } from "@/lib/mockData";

function fmt(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

export default function ChannelProfile({ channel }: { channel: ChannelData }) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
      <div
        className="h-20 bg-gradient-to-r from-red-400 via-pink-500 to-purple-600"
        style={{ backgroundImage: `url(${channel.banner})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="px-5 pb-5">
        <div className="flex items-end justify-between -mt-8 mb-3">
          <div className="w-16 h-16 rounded-2xl border-4 border-white dark:border-gray-900 shadow-md overflow-hidden bg-gray-100">
            <img
              src={channel.avatar}
              alt={channel.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(channel.name)}&background=ef4444&color=fff&size=64`;
              }}
            />
          </div>
          <a
            href={`https://youtube.com/${channel.handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5"
          >
            <ExternalLink size={12} />
            View Channel
          </a>
        </div>
        <div className="flex items-center gap-1.5 mb-1">
          <h3 className="font-bold text-gray-900 dark:text-white text-base">{channel.name}</h3>
          <BadgeCheck size={16} className="text-blue-500 fill-blue-500" />
        </div>
        <p className="text-xs text-gray-400 mb-2">{channel.handle}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2">{channel.description}</p>
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
          <span className="flex items-center gap-1"><MapPin size={11} /> {channel.country}</span>
          <span className="flex items-center gap-1"><Calendar size={11} /> Joined {new Date(channel.joinedDate).getFullYear()}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Subscribers", value: fmt(channel.subscribers) },
            { label: "Videos", value: fmt(channel.totalVideos) },
            { label: "Total Views", value: fmt(channel.totalViews) },
          ].map(({ label, value }) => (
            <div key={label} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 text-center">
              <p className="text-base font-bold text-gray-900 dark:text-white">{value}</p>
              <p className="text-[10px] text-gray-400 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
