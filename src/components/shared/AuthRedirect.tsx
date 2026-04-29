"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useAuth from "@/hooks/useAuth";
import SplashScreen from "./SplashScreen";

interface Props {
  children: React.ReactNode;
}

const AuthRedirect: React.FC<Props> = ({ children }) => {
  const { session } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (session) {
      router.replace("/dashboard");
    }
  }, [session, router, mounted]);

  // Prevent hydration mismatch — show nothing until mounted
  if (!mounted) return <SplashScreen />;

  // Still loading session
  if (session === undefined) return <SplashScreen />;

  // Authenticated — redirect happening
  if (session) return <SplashScreen />;

  // Not authenticated — show login/signup form
  return <>{children}</>;
};

export default AuthRedirect;