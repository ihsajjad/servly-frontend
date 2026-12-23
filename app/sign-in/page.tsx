"use client";

import Link from "next/link";

import {
  Eye,
  EyeOff,
  Wrench,
  ShieldCheck,
  Clock,
  Sparkles,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import SignInForm from "./sign-in-form";

const SignInPage = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Decorative background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.55_0.19_255/0.12),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] -z-10 h-72 w-72 rounded-full bg-accent/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-15%] left-[-8%] -z-10 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
      />

      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Left — Brand / value props (desktop) */}
        <section className="hidden lg:flex lg:flex-col lg:gap-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Wrench className="h-5 w-5" strokeWidth={2.25} />
            </span>
            <span className="text-xl font-bold tracking-tight">Servly</span>
          </Link>

          <div className="space-y-4">
            <h1 className="text-4xl font-bold leading-tight tracking-tight">
              Welcome back.{" "}
              <span className="text-primary">Your pro is waiting.</span>
            </h1>
            <p className="max-w-md text-muted-foreground">
              Sign in to manage bookings, message providers, and track your
              service history — all in one place.
            </p>
          </div>

          <ul className="space-y-4">
            {[
              {
                icon: ShieldCheck,
                title: "Verified professionals",
                desc: "Every provider is background-checked before they appear.",
              },
              {
                icon: Clock,
                title: "Same-day availability",
                desc: "Pick a time that works. Get confirmed fast.",
              },
              {
                icon: Sparkles,
                title: "Transparent pricing",
                desc: "Upfront prices — no hidden fees, no surprises.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Right — Sign in card */}
        <section className="flex w-full justify-center lg:justify-end">
          <Card className="w-full max-w-md border-border/70 bg-card/80 text-card-foreground shadow-xl backdrop-blur-sm">
            <CardHeader className="space-y-2">
              <div className="mb-2 flex items-center gap-2 lg:hidden">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <Wrench className="h-4 w-4" strokeWidth={2.25} />
                </span>
                <span className="text-lg font-bold tracking-tight">Servly</span>
              </div>
              <CardTitle className="text-2xl font-heading text-card-foreground">
                Sign in to your account
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Enter your email and password to continue.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SignInForm />

              <p className="mt-6 text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link
                  href="/sign-up"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default SignInPage;
