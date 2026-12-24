"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Wrench, Mail, Phone, MapPin } from "lucide-react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();

  const [year, setYear] = useState<string>("");
  const isDashboard = pathname.startsWith("/dashboard");

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  if (isDashboard) return null;

  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Top row: brand + columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              className="flex items-center gap-2.5"
              aria-label="Servly home"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <Wrench className="h-4 w-4" strokeWidth={2.25} />
              </span>
              <span className="text-lg font-bold tracking-tight text-foreground">
                Servly
              </span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              Connecting customers with trusted local professionals for
              plumbing, electrical, AC, cleaning, and appliance repair.
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Facebook"
                className="rounded-full text-muted-foreground hover:text-foreground"
              >
                <FaFacebook className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Twitter"
                className="rounded-full text-muted-foreground hover:text-foreground"
              >
                <FaTwitter className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Instagram"
                className="rounded-full text-muted-foreground hover:text-foreground"
              >
                <FaInstagram className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="LinkedIn"
                className="rounded-full text-muted-foreground hover:text-foreground"
              >
                <FaLinkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Company links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Providers", href: "/providers" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Help Center", href: "/help" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
                {
                  label: "Become a Provider",
                  href: "/provider-apply",
                },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">
              Get in touch
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                <span>support@servly.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                <span>+880 1234 567890</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>

            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <Input
                type="email"
                placeholder="Your email"
                aria-label="Email for newsletter"
                className="border-input bg-background text-foreground placeholder:text-muted-foreground"
              />
              <Button type="submit" size="sm">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {year} Servly. All rights reserved.</p>
          <p>Built with care for local communities.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
