import AppProvider from "@/providers/AppProvider";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Habit Tracker | Daily Ledger",
  description: "A quiet almanac for the small disciplines that build a life.",
  manifest: "/manifest.json",
};

// This script runs before React hydrates - prevents theme flash
const themeScript = `
(function () {
  try {
    var saved = localStorage.getItem('habit-tracker-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = saved === 'dark' || saved === 'light' ? saved : (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="h-full"
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#f5f0e8" />
        <link rel="icon" href="/icons/icon-192.png" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body
        className="grain bg-paper text-ink relative flex min-h-full flex-col"
        suppressHydrationWarning
      >
        {/*
          suppressHydrationWarning on body because the theme script
          modifies data-theme before React hydrates
        */}
        <script
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        <div className="relative z-10 flex flex-1 flex-col">
          <AppProvider>{children}</AppProvider>
        </div>
      </body>
    </html>
  );
}