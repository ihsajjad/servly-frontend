export const instant = false;

import type { Metadata } from "next";
import ProviderApplyForm from "./(components)/provider-application-form";
import { Suspense } from "react";
import Loading from "@/components/shared/loading";

export const metadata: Metadata = {
  title: "Become a Provider",
  description: "Apply to join Servly as a verified local service provider.",
};

export default function ProviderApplyPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-background text-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.55_0.19_255/0.10),transparent_70%)]"
      />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center rounded-full border border-border/60 bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            Provider onboarding
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Become a Servly provider
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Share your skills, upload your NID, and our admin team will review
            your application within 24 hours. Once verified, your profile goes
            live and customers can book you.
          </p>
        </div>

        <Suspense fallback={<Loading label="Loading form..." />}>
          <ProviderApplyForm />
        </Suspense>
      </div>
    </div>
  );
}
