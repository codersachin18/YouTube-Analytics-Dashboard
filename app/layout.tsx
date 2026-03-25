import type { Metadata } from "next";
import "./globals.css";
import { DarkModeProvider } from "@/lib/darkMode";

export const metadata: Metadata = {
  title: "Youtube Insights — YouTube Competitor Analytics",
  description: "Analyze any YouTube channel instantly. See what's crushing it this month.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <DarkModeProvider>{children}</DarkModeProvider>
      </body>
    </html>
  );
}
