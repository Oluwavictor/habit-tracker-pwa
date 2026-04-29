"use client";

import AuthProvider from "./AuthProvider";
import ServiceWorkerRegistration from "@/components/shared/ServiceWorkerRegistration";

const AppProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <AuthProvider>
      <ServiceWorkerRegistration />
      {children}
    </AuthProvider>
  );
};

export default AppProvider;