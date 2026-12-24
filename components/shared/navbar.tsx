"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Menu,
  Moon,
  Sun,
  User,
  LogOut,
  LayoutDashboard,
  Settings,
  X,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserType } from "@/lib/data-types";
import {
  api,
  useGetCurrentUserQuery,
  useSignOutMutation,
} from "@/lib/redux/api";
import { getMutationError } from "@/lib/utils";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/lib/redux";
import { clearUser, setUser } from "@/lib/redux/features/authSlice";

const routes = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Providers", href: "/providers" },
  { label: "About", href: "/about" },
];

const Navbar = () => {
  const dispatch = useDispatch();

  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { user, isLoading } = useSelector((state: RootState) => state.auth);

  const [signOut, { isLoading: isSignningOut }] = useSignOutMutation();

  useEffect(() => setMounted(true), []);
  useEffect(() => setMobileOpen(false), [pathname]);

  const isDashboard = pathname.startsWith("/dashboard");

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const toggleTheme = () =>
    setTheme(resolvedTheme === "dark" ? "light" : "dark");

  const handlSignOut = async () => {
    const res = await signOut();

    if (res.data) {
      dispatch(clearUser()); // clearing the state
      // dispatch(api.util.invalidateTags(["CurrentUser"])); // force refetch

      toast.success("Sign in successfull!");
    } else {
      toast.error(getMutationError(res.error));
    }
  };

  if (isDashboard) return null;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/70 backdrop-blur-xl supports-backdrop-filter:bg-background/50">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="Servly home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
            <Wrench className="h-4 w-4" strokeWidth={2.25} />
          </span>
          <span className="text-lg font-bold tracking-tight text-foreground">
            Servly
          </span>
        </Link>

        {/* Desktop routes */}
        <ul className="hidden items-center gap-1 rounded-full border border-border/60 bg-muted/40 p-1 md:flex">
          {routes.map((r) => {
            const active = isActive(r.href);
            return (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                    active
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {r.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right */}
        <div className="flex shrink-0 items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="relative rounded-full text-foreground hover:bg-accent"
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Sun className="h-[1.15rem] w-[1.15rem]" />
              ) : (
                <Moon className="h-[1.15rem] w-[1.15rem]" />
              )
            ) : (
              <span className="h-[1.15rem] w-[1.15rem]" />
            )}
          </Button>

          {isLoading ? (
            <div className="hidden items-center gap-2 md:flex">
              <div className="h-7 w-16 animate-pulse rounded-md bg-muted" />
              <div className="h-7 w-20 animate-pulse rounded-md bg-muted" />
            </div>
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Open user menu"
                className="rounded-full outline-none ring-offset-background transition focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Avatar className="h-9 w-9 ring-2 ring-border/60">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="bg-muted text-xs font-medium text-muted-foreground">
                    {user.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-foreground">
                        {user.name}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {user.email}
                      </span>
                    </div>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  render={
                    <Link
                      href={`/dashboard/${user.role.toLowerCase()}`}
                      className="cursor-pointer"
                    />
                  }
                >
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem
                  render={<Link href="/profile" className="cursor-pointer" />}
                >
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem
                  render={<Link href="/settings" className="cursor-pointer" />}
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handlSignOut}
                    className="cursor-pointer w-full"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out{" "}
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Button
                variant="ghost"
                size="sm"
                nativeButton={false}
                render={<Link href="/sign-in" />}
              >
                Log in
              </Button>
              <Button
                size="sm"
                nativeButton={false}
                render={<Link href="/sign-up" />}
              >
                Sign up
              </Button>
            </div>
          )}

          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="rounded-full md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-b border-border/60 bg-background/95 backdrop-blur-xl transition-all duration-200 md:hidden ${
          mobileOpen
            ? "max-h-[calc(100vh-4rem)] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <ul className="space-y-1 px-4 py-3">
          {routes.map((r) => {
            const active = isActive(r.href);
            return (
              <li key={r.href}>
                <Link
                  href={r.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  {r.label}
                </Link>
              </li>
            );
          })}
        </ul>
        {!user && !isLoading && (
          <div className="flex flex-col gap-2 border-t border-border/60 px-4 py-3">
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/login" />}
              onClick={() => setMobileOpen(false)}
            >
              Log in
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/signup" />}
              onClick={() => setMobileOpen(false)}
            >
              Sign up
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
