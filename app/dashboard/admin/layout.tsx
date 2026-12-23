"use client";

import React, { ReactNode } from "react";
import {
  LayoutDashboard,
  Users,
  Wrench,
  CreditCard,
  Settings,
  ShieldCheck,
  ArrowLeft,
  Lock,
} from "lucide-react";
import Link from "next/link";

import DashboardLayout from "../(components)/dashboard-layout";
import { LucideIcon } from "lucide-react/types";
import { useGetCurrentUserQuery } from "@/lib/redux/api";
import Loading from "@/components/shared/loading";
import EmptyState from "@/components/shared/empty-state";

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const navItems: NavItem[] = [
  { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
  { label: "Users", href: "/dashboard/admin/users", icon: Users },
  { label: "Providers", href: "/dashboard/admin/providers", icon: Wrench },
  { label: "Payments", href: "/dashboard/admin/payments", icon: CreditCard },
  {
    label: "Verifications",
    href: "/dashboard/admin/verifications",
    icon: ShieldCheck,
  },
  { label: "Settings", href: "/dashboard/admin/settings", icon: Settings },
];

const AdminDashboardLayout = ({ children }: { children: ReactNode }) => {
  return <DashboardLayout navItems={navItems}>{children}</DashboardLayout>;
};

export default AdminDashboardLayout;
