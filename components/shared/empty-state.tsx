// components/shared/EmptyState.tsx
import { ReactNode } from "react";
import { Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

type EmptyStateProps = {
  /** Icon shown in the tile (defaults to Inbox) */
  icon?: ReactNode;
  /** Heading */
  title: string;
  /** Supporting text */
  description?: string;
  /** Primary CTA */
  action?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  /** Secondary CTA */
  secondaryAction?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  /** Compact variant for tables / cards */
  compact?: boolean;
  className?: string;
};

function renderAction(
  action: NonNullable<EmptyStateProps["action"]>,
  variant: "default" | "outline",
) {
  if (action.href) {
    return (
      <Button
        variant={variant}
        nativeButton={false}
        render={<Link href={action.href} />}
      >
        {action.label}
      </Button>
    );
  }
  return (
    <Button variant={variant} onClick={action.onClick}>
      {action.label}
    </Button>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  compact = false,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-border/70 bg-muted/20 text-center",
        compact ? "px-4 py-8" : "px-6 py-14",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-full bg-primary/10 text-primary",
          compact ? "h-10 w-10" : "h-14 w-14",
        )}
      >
        {icon ?? (
          <Inbox className={compact ? "h-5 w-5" : "h-6 w-6"} strokeWidth={2} />
        )}
      </div>

      <h3
        className={cn(
          "mt-4 font-semibold text-foreground",
          compact ? "text-base" : "text-lg",
        )}
      >
        {title}
      </h3>

      {description && (
        <p
          className={cn(
            "mt-1 max-w-sm text-muted-foreground",
            compact ? "text-xs" : "text-sm",
          )}
        >
          {description}
        </p>
      )}

      {(action || secondaryAction) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {action && renderAction(action, "default")}
          {secondaryAction && renderAction(secondaryAction, "outline")}
        </div>
      )}
    </div>
  );
}

export default EmptyState;
