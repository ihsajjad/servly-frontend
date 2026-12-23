"use client";

import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type LoadingVariant = "spinner" | "dots" | "bars" | "pulse" | "ring" | "orbit";

type LoadingProps = {
  /** Full-page centered loader */
  fullPage?: boolean;
  /** Optional label under the loader */
  label?: string;
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Loader style */
  variant?: LoadingVariant;
  className?: string;
};

const sizeMap = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-10 w-10",
} as const;

const dotSizeMap = {
  sm: "h-1.5 w-1.5",
  md: "h-2 w-2",
  lg: "h-3 w-3",
} as const;

const barSizeMap = {
  sm: "h-4 w-1",
  md: "h-6 w-1.5",
  lg: "h-9 w-2",
} as const;

/* -------- Spinner (Loader2) -------- */
function SpinnerLoader({ size }: { size: "sm" | "md" | "lg" }) {
  return (
    <Loader2
      className={cn("animate-spin text-primary", sizeMap[size])}
      strokeWidth={2.25}
    />
  );
}

/* -------- Dots -------- */
function DotsLoader({ size }: { size: "sm" | "md" | "lg" }) {
  return (
    <div className="flex items-center gap-1.5">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={cn(
            "rounded-full bg-primary animate-bounce",
            dotSizeMap[size],
          )}
          style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.9s" }}
        />
      ))}
    </div>
  );
}

/* -------- Bars -------- */
function BarsLoader({ size }: { size: "sm" | "md" | "lg" }) {
  return (
    <div className="flex items-end gap-1">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={cn(
            "rounded-sm bg-primary animate-pulse",
            barSizeMap[size],
          )}
          style={{
            animationDelay: `${i * 0.12}s`,
            animationDuration: "1s",
          }}
        />
      ))}
    </div>
  );
}

/* -------- Pulse ring -------- */
function PulseLoader({ size }: { size: "sm" | "md" | "lg" }) {
  return (
    <span className="relative flex items-center justify-center">
      <span
        className={cn(
          "absolute rounded-full bg-primary/40 animate-ping",
          sizeMap[size],
        )}
      />
      <span className={cn("relative rounded-full bg-primary", sizeMap[size])} />
    </span>
  );
}

/* -------- Ring (SVG circle with stroke-dashoffset) -------- */
function RingLoader({ size }: { size: "sm" | "md" | "lg" }) {
  const dims = { sm: 20, md: 28, lg: 44 }[size];
  const stroke = { sm: 2.5, md: 3, lg: 3.5 }[size];
  const radius = (dims - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  return (
    <svg
      width={dims}
      height={dims}
      viewBox={`0 0 ${dims} ${dims}`}
      className="animate-spin text-primary"
      aria-hidden="true"
    >
      <circle
        cx={dims / 2}
        cy={dims / 2}
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
        strokeOpacity={0.15}
      />
      <circle
        cx={dims / 2}
        cy={dims / 2}
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * 0.7}
      />
    </svg>
  );
}

/* -------- Orbit (three rotating dots around a center) -------- */
function OrbitLoader({ size }: { size: "sm" | "md" | "lg" }) {
  const dims = { sm: 20, md: 28, lg: 44 }[size];
  return (
    <div
      className="relative"
      style={{ width: dims, height: dims }}
      aria-hidden="true"
    >
      {[0, 120, 240].map((deg, i) => (
        <span
          key={i}
          className="absolute inset-0 animate-spin text-primary"
          style={{
            animationDuration: "1.2s",
            animationDelay: `${i * 0.1}s`,
            transform: `rotate(${deg}deg)`,
          }}
        >
          <span
            className={cn(
              "absolute rounded-full bg-primary",
              size === "lg"
                ? "h-2.5 w-2.5"
                : size === "md"
                  ? "h-2 w-2"
                  : "h-1.5 w-1.5",
            )}
            style={{ top: 0, left: "50%", transform: "translateX(-50%)" }}
          />
        </span>
      ))}
      <span className="absolute inset-0 m-auto h-1.5 w-1.5 rounded-full bg-primary/60" />
    </div>
  );
}

export function Loading({
  fullPage = false,
  label,
  size = "md",
  variant = "spinner",
  className,
}: LoadingProps) {
  const renderLoader = () => {
    switch (variant) {
      case "dots":
        return <DotsLoader size={size} />;
      case "bars":
        return <BarsLoader size={size} />;
      case "pulse":
        return <PulseLoader size={size} />;
      case "ring":
        return <RingLoader size={size} />;
      case "orbit":
        return <OrbitLoader size={size} />;
      case "spinner":
      default:
        return <SpinnerLoader size={size} />;
    }
  };

  const content = (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      {renderLoader()}
      {label && <p className="text-sm text-muted-foreground">{label}</p>}
    </div>
  );

  if (fullPage) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-10">{content}</div>
  );
}

/** Skeleton block — useful for cards, lists, table rows */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      aria-hidden="true"
    />
  );
}

export default Loading;
