"use client";

import { useEffect, useState, ReactNode } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { useGetCurrentUserQuery } from "@/lib/redux/api";
import Loading from "@/components/shared/loading";
import EmptyState from "@/components/shared/empty-state";

export default function SecureAdmin({ children }: { children: ReactNode }) {
  const { data, isLoading, isError } = useGetCurrentUserQuery();
  const user = data?.data;

  // Critical: server + first client render must match
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Both server and first client render hit this branch
  if (!mounted || isLoading) {
    return (
      <Loading
        fullPage
        variant="ring"
        size="lg"
        label="Verifying your access..."
      />
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <EmptyState
          icon={<ShieldCheck className="h-6 w-6" />}
          title="Couldn't verify your session"
          description="We couldn't reach the server. Check your connection and try again."
          action={{ label: "Go home", href: "/" }}
        />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <EmptyState
          icon={<Lock className="h-6 w-6" />}
          title="You need to sign in"
          description="This area is restricted to administrators."
          action={{ label: "Sign in", href: "/sign-in" }}
        />
      </div>
    );
  }

  if (user.role !== "ADMIN") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <EmptyState
          icon={<Lock className="h-6 w-6" />}
          title="Access denied"
          description="You don't have permission to view the admin dashboard."
          action={{ label: "Go to your dashboard", href: "/dashboard" }}
        />
      </div>
    );
  }

  return <>{children}</>;
}
