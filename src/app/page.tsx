"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import SplashScreen from "@/components/shared/SplashScreen";
import useAuth from "@/hooks/useAuth";

export default function HomePage() {
  const { session } = useAuth();
  const router = useRouter();
  const hasRedirected = useRef(false);
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);

  // Enforce minimum splash time (800ms per spec)
  useEffect(() => {
    const timer = setTimeout(() => setMinTimeElapsed(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (session === undefined) return;
    if (!minTimeElapsed) return;
    if (hasRedirected.current) return;

    hasRedirected.current = true;
    router.replace(session ? "/dashboard" : "/login");
  }, [session, minTimeElapsed, router]);

  return <SplashScreen />;
}