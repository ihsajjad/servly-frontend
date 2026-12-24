"use client";

import { useEffect, useState, ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { useGetCurrentUserQuery } from "@/lib/redux/api";
import Loading from "@/components/shared/loading";
import EmptyState from "@/components/shared/empty-state";

export default function PrivateRoute({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data, isLoading, isError } = useGetCurrentUserQuery();
  const user = data?.data;

  // Critical: server + first client render must match
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Redirect to /sign-in when unauthenticated.
  // Must run in an effect (not during render) — navigation is a side effect.
  useEffect(() => {
    if (!mounted || isLoading) return;
    if (!user) {
      const redirect = encodeURIComponent(pathname);
      router.replace(`/sign-in?redirect=${redirect}`);
    }
  }, [mounted, isLoading, user, pathname, router]);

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
    // Render a loading shell while the redirect runs — prevents a flash
    return (
      <Loading
        fullPage
        variant="ring"
        size="lg"
        label="Redirecting to sign in..."
      />
    );
  }

  return <>{children}</>;
}
