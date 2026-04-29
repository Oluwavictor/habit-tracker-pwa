"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useAuth from "@/hooks/useAuth";
import SplashScreen from "./SplashScreen";

interface Props {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<Props> = ({ children }) => {
  const { session } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (session === null) {
      router.replace("/login");
    }
  }, [session, router, mounted]);

  // Always render SplashScreen on server and before mount
  if (!mounted) return <SplashScreen />;

  // Still reading localStorage
  if (session === undefined) return <SplashScreen />;

  // Not authenticated
  if (session === null) return <SplashScreen />;

  return <>{children}</>;
};

export default ProtectedRoute;