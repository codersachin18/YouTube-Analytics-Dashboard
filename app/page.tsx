"use client";
import { useState, useRef, useCallback } from "react";
import Sidebar from "@/components/Sidebar";
import ChannelInput from "@/components/ChannelInput";
import ChannelProfile from "@/components/ChannelProfile";
import ChannelAnalyticsPanel from "@/components/ChannelAnalyticsPanel";
import OverviewStats from "@/components/OverviewStats";
import ViewsChart from "@/components/ViewsChart";
import VideoGrid from "@/components/VideoGrid";
import TopVideoSpotlight from "@/components/TopVideoSpotlight";
import AchievementsPanel from "@/components/AchievementsPanel";
import TopVideosView from "@/components/TopVideosView";
import AnalyticsView from "@/components/AnalyticsView";
import AudienceView from "@/components/AudienceView";
import AllVideosView from "@/components/AllVideosView";
import QuickAnalyticsView from "@/components/QuickAnalyticsView";
import DarkToggle from "@/components/DarkToggle";
import { transformChannel } from "@/lib/transformYouTube";
import type { ChannelData } from "@/lib/mockData";
import { Bell, ChevronDown, Loader2, AlertCircle, RefreshCw } from "lucide-react";

const TIME_TABS = ["Week", "Month", "Year"];

export default function Home() {
  const [activeView, setActiveView] = useState("dashboard");
  const [channelData, setChannelData] = useState<ChannelData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("Week");
  const mainRef = useRef<HTMLElement>(null);

  const handleViewChange = useCallback((id: string) => {
    setActiveView(id);
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleAnalyze = async (url: string) => {
    setLoading(true);
    setError(null);
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    try {
      const res = await fetch(`/api/channel?url=${encodeURIComponent(url)}`);
      const json = await res.json();
      if (!res.ok || json.error) throw new Error(json.error ?? "Failed to fetch channel data");
      const data = transformChannel(json);
      setChannelData(data);
      setActiveView("dashboard");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
      mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const topVideo = channelData?.videos.slice().sort((a, b) => b.views - a.views)[0];
  const hasData = !!channelData;

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center py-24 gap-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center shadow-lg shadow-red-200 dark:shadow-red-900">
            <Loader2 size={26} className="text-white animate-spin" />
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Fetching channel data...</p>
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-red-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center py-24 gap-4 px-6">
          <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-950 flex items-center justify-center">
            <AlertCircle size={26} className="text-red-500" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">Could not load channel</p>
            <p className="text-xs text-gray-400 max-w-sm">{error}</p>
          </div>
          <button
            onClick={() => setError(null)}
            className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white text-xs font-semibold rounded-xl hover:opacity-90 transition-opacity"
          >
            <RefreshCw size={13} /> Try Again
          </button>
        </div>
      );
    }

    if (!hasData) return <ChannelInput onAnalyze={handleAnalyze} loading={loading} />;

    if (activeView === "top-videos")      return <TopVideosView videos={channelData.videos} />;
    if (activeView === "analytics")       return <AnalyticsView channel={channelData} />;
    if (activeView === "audience")        return <AudienceView channel={channelData} />;
    if (activeView === "all-videos")      return <AllVideosView videos={channelData.videos} />;
    if (activeView === "quick-analytics") return <QuickAnalyticsView channel={channelData} />;

    return (
      <div className="flex flex-col lg:flex-row gap-5">
        {/* Right panel — shows ABOVE video grid on mobile, right side on desktop */}
        <div className="w-full lg:hidden space-y-4">
          <ChannelProfile channel={channelData} />
          <ChannelAnalyticsPanel channel={channelData} />
          {topVideo && <TopVideoSpotlight video={topVideo} onViewAll={() => handleViewChange("top-videos")} />}
          <AchievementsPanel channel={channelData} />
        </div>

        {/* Main column */}
        <div className="flex-1 min-w-0 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <OverviewStats channel={channelData} timePeriod={activeTab} />
            <ViewsChart channel={channelData} />
          </div>
          <VideoGrid videos={channelData.videos} channel={channelData} />
        </div>

        {/* Right panel — desktop only */}
        <div className="hidden lg:block w-72 flex-shrink-0 space-y-4">
          <ChannelProfile channel={channelData} />
          <ChannelAnalyticsPanel channel={channelData} />
          {topVideo && <TopVideoSpotlight video={topVideo} onViewAll={() => handleViewChange("top-videos")} />}
          <AchievementsPanel channel={channelData} />
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f4f6fb] dark:bg-[#0f1117]">
      <Sidebar activeView={activeView} onViewChange={handleViewChange} hasData={hasData} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="flex-shrink-0 flex items-center justify-between px-4 lg:px-6 py-3 lg:py-4 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 z-10">
          <div>
            <h1 className="text-sm lg:text-base font-bold text-gray-900 dark:text-white">Competitor Analytics</h1>
            <p className="text-[10px] lg:text-xs text-gray-400 hidden sm:block">Competitor intelligence dashboard</p>
          </div>
          <div className="flex items-center gap-2 lg:gap-3">
            {hasData && activeView === "dashboard" && (
              <div className="hidden sm:flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1 gap-0.5">
                {TIME_TABS.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 lg:px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                      activeTab === tab
                        ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                        : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            )}
            <DarkToggle />
            <button className="relative w-8 h-8 lg:w-9 lg:h-9 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <Bell size={15} className="text-gray-500 dark:text-gray-400" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <button className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
              <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-xl bg-gradient-to-br from-red-400 to-pink-500 flex items-center justify-center text-white text-xs font-bold">U</div>
              <ChevronDown size={13} className="text-gray-400 hidden sm:block" />
            </button>
          </div>
        </header>

        <main ref={mainRef} className="flex-1 overflow-y-auto pb-20 lg:pb-0">
          {hasData && !loading && (
            <div className="px-4 lg:px-6 pt-4 lg:pt-5">
              <ChannelInput onAnalyze={handleAnalyze} loading={loading} compact />
            </div>
          )}
          <div className={hasData && !loading ? "p-4 lg:p-6 pt-3 lg:pt-4" : ""}>
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
