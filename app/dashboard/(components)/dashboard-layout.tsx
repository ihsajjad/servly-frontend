"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  LayoutDashboard,
  Users,
  Wrench,
  CreditCard,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react/types";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/redux";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  const { user, isLoading } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("admin-sidebar-collapsed");
    if (saved === "true") setCollapsed(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("admin-sidebar-collapsed", String(collapsed));
  }, [collapsed, mounted]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        if (window.innerWidth >= 1024) setCollapsed((v) => !v);
        else setMobileOpen((v) => !v);
      }
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const sidebarWidth = collapsed ? "w-[76px]" : "w-64";

  const navItems: NavItem[] = [];
  if (mounted && !isLoading && user?.role === "ADMIN") {
    navItems.push(
      { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
      { label: "Users", href: "/dashboard/admin/users", icon: Users },
      { label: "Providers", href: "/dashboard/admin/providers", icon: Wrench },
      {
        label: "Payments",
        href: "/dashboard/admin/payments",
        icon: CreditCard,
      },
      {
        label: "Verifications",
        href: "/dashboard/admin/verifications",
        icon: ShieldCheck,
      },
      { label: "Settings", href: "/dashboard/admin/settings", icon: Settings },
    );
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* ---------- Mobile Top Bar ---------- */}
      <header className="fixed top-0 left-0 right-0 z-40 flex h-14 items-center justify-between border-b border-border/60 bg-background/85 px-4 backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-card text-foreground transition-colors hover:bg-accent"
          aria-label="Open sidebar"
          aria-expanded={mobileOpen}
        >
          <Menu className="h-5 w-5" />
        </button>

        <span className="text-sm font-semibold tracking-tight">
          Servly <span className="text-primary">Admin</span>
        </span>

        <div className="w-9" aria-hidden="true" />
      </header>

      {/* ---------- Mobile Backdrop ---------- */}
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close sidebar"
        onClick={closeMobile}
        className={cn(
          "fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm transition-opacity duration-200 lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* ---------- Sidebar ---------- */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border/60 bg-card",
          "transition-[width,transform] duration-300 ease-out",
          sidebarWidth,
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0",
        )}
      >
        {/* Sidebar Header */}
        <div
          className={cn(
            "flex h-14 shrink-0 items-center border-b border-border/60",
            collapsed ? "justify-center px-2" : "justify-between px-4",
          )}
        >
          {collapsed ? (
            <Link
              href="/dashboard/admin"
              onClick={closeMobile}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground text-xs font-bold"
              title="Servly Admin"
            >
              S
            </Link>
          ) : (
            <Link
              href="/dashboard/admin"
              onClick={closeMobile}
              className="text-base font-bold tracking-tight"
            >
              Servly <span className="text-primary">Admin</span>
            </Link>
          )}

          <button
            type="button"
            onClick={closeMobile}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>

          {!collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              className="hidden h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:inline-flex"
              aria-label="Collapse sidebar"
              title="Collapse sidebar (Ctrl+B)"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Section label */}
        {!collapsed && (
          <p className="px-5 pt-4 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Manage
          </p>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-2">
          {mounted ? (
            <ul className="flex flex-col gap-0.5">
              {navItems.map(({ href, label, icon: Icon }) => {
                const isActive =
                  href === "/dashboard/admin"
                    ? pathname === href
                    : pathname.startsWith(href);

                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={closeMobile}
                      className={cn(
                        "group flex items-center rounded-lg text-sm font-medium transition-colors",
                        collapsed
                          ? "justify-center px-2 py-2.5"
                          : "gap-3 px-3 py-2.5",
                        isActive
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                      title={collapsed ? label : undefined}
                    >
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center">
                        <Icon />
                      </span>
                      {!collapsed && (
                        <>
                          <span className="flex-1 truncate">{label}</span>
                          {isActive && (
                            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                          )}
                        </>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className="flex flex-col gap-0.5" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <li
                  key={i}
                  className={cn(
                    "animate-pulse rounded-lg bg-muted/60",
                    collapsed ? "mx-auto h-9 w-9" : "h-9 w-full",
                  )}
                />
              ))}
            </ul>
          )}
        </nav>

        {/* Sidebar Footer */}
        <div className="shrink-0 border-t border-border/60 p-2">
          {collapsed ? (
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="inline-flex h-10 w-full items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              aria-label="Expand sidebar"
              title="Expand sidebar (Ctrl+B)"
            >
              <PanelLeftOpen className="h-5 w-5" />
            </button>
          ) : (
            <Link
              href="/"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <ChevronRight className="h-4 w-4 shrink-0 rotate-180" />
              <span>Back to site</span>
            </Link>
          )}
        </div>
      </aside>

      {/* ---------- Main Content ---------- */}
      <div
        className={cn(
          "flex min-h-screen flex-1 flex-col transition-[padding] duration-300 ease-out",
          "pt-14 lg:pt-0",
          collapsed ? "lg:pl-19" : "lg:pl-64",
        )}
      >
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
