"use client";

import { useEffect, useState } from "react";

const SplashScreen = () => {
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
      setCurrentDate(
        now.toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      );
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      data-testid="splash-screen"
      role="status"
      aria-label="Loading Habit Tracker"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6"
      style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" }}
    >
      {/* Animated background orbs */}
      <div
        className="absolute top-20 left-20 h-64 w-64 rounded-full opacity-20 blur-3xl"
        style={{
          background: "var(--color-primary)",
          animation: "pulse-soft 4s ease-in-out infinite",
        }}
      />
      <div
        className="absolute bottom-20 right-20 h-80 w-80 rounded-full opacity-15 blur-3xl"
        style={{
          background: "#f093fb",
          animation: "pulse-soft 4s ease-in-out infinite 1s",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10 blur-3xl"
        style={{
          background: "var(--color-accent)",
          animation: "pulse-soft 3s ease-in-out infinite 0.5s",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-8 text-center">
        {/* Icon */}
        <div
          className="anim-bounce-in flex h-20 w-20 items-center justify-center rounded-2xl text-4xl shadow-2xl"
          style={{
            background: "linear-gradient(135deg, #4f46e5, #818cf8)",
            boxShadow: "0 20px 60px rgba(79, 70, 229, 0.5)",
          }}
        >
          ✦
        </div>

        {/* App name */}
        <div className="anim-fade-up delay-100 flex flex-col gap-2">
          <h1
            className="text-5xl font-bold tracking-tight sm:text-6xl"
            style={{ color: "#ffffff" }}
          >
            Habit{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #818cf8, #f093fb)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Tracker
            </span>
          </h1>
          <p
            className="text-lg font-light tracking-wide"
            style={{ color: "rgba(232,232,240,0.7)" }}
          >
            Build habits that last a lifetime
          </p>
        </div>

        {/* Live date and time */}
        <div
          className="anim-fade-up delay-200 flex flex-col items-center gap-1 rounded-2xl px-8 py-4"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(12px)",
          }}
        >
          <p
            className="font-mono text-3xl font-semibold tabular-nums"
            style={{ color: "#ffffff" }}
          >
            {currentTime || "00:00:00 AM"}
          </p>
          <p
            className="text-sm font-medium"
            style={{ color: "rgba(232,232,240,0.6)" }}
          >
            {currentDate || "Loading date..."}
          </p>
        </div>

        {/* Loading indicator */}
        <div className="anim-fade-up delay-300 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-2 w-2 rounded-full"
                style={{
                  background: "var(--color-primary-light)",
                  animation: `pulse-soft 1.2s ease-in-out infinite ${i * 0.2}s`,
                }}
              />
            ))}
          </div>
          <p
            className="text-sm font-medium tracking-widest uppercase"
            style={{ color: "rgba(232,232,240,0.5)" }}
          >
            Loading your habits...
          </p>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;