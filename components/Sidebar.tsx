"use client";
import { useState } from "react";
import {
  LayoutDashboard, TrendingUp, BarChart2, Users, Video,
  Zap, Settings, ChevronLeft, ChevronRight, Gauge,
  X, Sun, Moon, Check,
} from "lucide-react";
import { useDarkMode } from "@/lib/darkMode";

const LANGUAGES = [
  { code: "en", name: "English",   flag: "🇺🇸" },
  { code: "es", name: "Español",   flag: "🇪🇸" },
  { code: "fr", name: "Français",  flag: "🇫🇷" },
  { code: "de", name: "Deutsch",   flag: "🇩🇪" },
];

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: Gauge,           label: "Quick Analytics", id: "quick-analytics" },
  { icon: TrendingUp,      label: "Top Videos", id: "top-videos" },
  { icon: BarChart2,       label: "Analytics", id: "analytics" },
  { icon: Users,           label: "Audience", id: "audience" },
  { icon: Video,           label: "All Videos", id: "all-videos" },
];

type Props = {
  activeView: string;
  onViewChange: (id: string) => void;
  hasData: boolean;
};

export default function Sidebar({ activeView, onViewChange, hasData }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("en");
  const { dark, toggle } = useDarkMode();

  const applyTheme = (mode: "light" | "dark") => {
    if (mode === "dark" && !dark) toggle();
    if (mode === "light" && dark) toggle();
  };

  return (
    <>
      {/* ── DESKTOP sidebar (lg+) ── */}
      <aside
        className={`hidden lg:flex relative flex-col bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 transition-all duration-300 ${
          collapsed ? "w-16" : "w-56"
        } h-screen flex-shrink-0`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 py-5 border-b border-gray-100 dark:border-gray-800">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center flex-shrink-0 shadow-sm shadow-red-200">
            <Zap size={15} className="text-white" />
          </div>
          {!collapsed && (
            <span className="font-bold text-gray-900 dark:text-white text-sm tracking-tight">
              Youtube Insights
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-4 space-y-0.5">
          {navItems.map(({ icon: Icon, label, id }) => {
            const locked = id !== "dashboard" && !hasData;
            return (
              <div key={id} className="relative group/nav">
                <button
                  onClick={() => !locked && onViewChange(id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                    activeView === id
                      ? "bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 cursor-pointer"
                      : locked
                      ? "text-gray-300 dark:text-gray-700 cursor-not-allowed"
                      : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-800 dark:hover:text-gray-200 cursor-pointer"
                  }`}
                >
                  <Icon
                    size={18}
                    className={`flex-shrink-0 ${
                      activeView === id
                        ? "text-red-500"
                        : locked
                        ? "text-gray-300 dark:text-gray-700"
                        : "text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300"
                    }`}
                  />
                  {!collapsed && <span>{label}</span>}
                </button>

                {/* Tooltip for locked items */}
                {locked && (
                  <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1.5 bg-gray-900 dark:bg-gray-700 text-white text-[10px] font-medium rounded-lg whitespace-nowrap opacity-0 group-hover/nav:opacity-100 transition-opacity duration-150 z-50 shadow-lg">
                    Paste a YouTube channel URL first
                    <span className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900 dark:border-r-gray-700" />
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="px-2 pb-4 border-t border-gray-100 dark:border-gray-800 pt-3 relative">
          <button
            onClick={() => setSettingsOpen((p) => !p)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              settingsOpen
                ? "bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400"
                : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-800 dark:hover:text-gray-200"
            }`}
          >
            <Settings size={18} className={`flex-shrink-0 ${settingsOpen ? "text-red-500" : "text-gray-400 dark:text-gray-500"}`} />
            {!collapsed && <span>Settings</span>}
          </button>

          {/* Settings popup — opens upward */}
          {settingsOpen && (
            <div className="absolute bottom-full left-2 right-2 mb-2 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl overflow-hidden z-20">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <span className="text-xs font-bold text-gray-800 dark:text-white">Settings</span>
                <button
                  onClick={() => setSettingsOpen(false)}
                  className="w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  <X size={12} className="text-gray-500 dark:text-gray-400" />
                </button>
              </div>

              {/* Theme */}
              <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Theme</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => applyTheme("light")}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      !dark
                        ? "bg-amber-50 dark:bg-amber-950 border-amber-300 text-amber-700 dark:text-amber-400"
                        : "border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                  >
                    <Sun size={13} /> Light
                  </button>
                  <button
                    onClick={() => applyTheme("dark")}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      dark
                        ? "bg-indigo-50 dark:bg-indigo-950 border-indigo-300 text-indigo-700 dark:text-indigo-400"
                        : "border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                  >
                    <Moon size={13} /> Dark
                  </button>
                </div>
              </div>

              {/* Language */}
              <div className="px-4 py-3">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Language</p>
                </div>
                <div className="space-y-1">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setSelectedLang(lang.code)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all ${
                        selectedLang === lang.code
                          ? "bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 font-semibold"
                          : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-base leading-none">{lang.flag}</span>
                        {lang.name}
                      </span>
                      {selectedLang === lang.code && (
                        <Check size={12} className="text-red-500" />
                      )}
                    </button>
                  ))}
                </div>
                <p className="text-[9px] text-gray-400 mt-2 text-center">Multi-language support coming soon</p>
              </div>
            </div>
          )}
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow z-10"
        >
          {collapsed ? (
            <ChevronRight size={12} className="text-gray-500" />
          ) : (
            <ChevronLeft size={12} className="text-gray-500" />
          )}
        </button>
      </aside>

      {/* ── MOBILE bottom nav (< lg) ── */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex items-center justify-around px-1 py-2 safe-area-pb">
        {navItems.map(({ icon: Icon, label, id }) => {
          const locked = id !== "dashboard" && !hasData;
          const active = activeView === id;
          return (
            <button
              key={id}
              onClick={() => !locked && onViewChange(id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition-all min-w-0 flex-1 ${
                active
                  ? "text-red-500"
                  : locked
                  ? "text-gray-300 dark:text-gray-700"
                  : "text-gray-400 dark:text-gray-500"
              }`}
            >
              <Icon size={20} />
              <span className="text-[9px] font-medium truncate w-full text-center leading-tight">
                {id === "all-videos" ? "All Videos" : label.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
