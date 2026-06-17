"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, Sun } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig, navLinks } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-secondary-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="bg-secondary-900 text-white">
        <div className="container-tight flex h-9 items-center justify-between text-xs sm:text-sm">
          <p className="hidden sm:block">
            Mon–Fri 7AM–6PM &middot; Sat 8AM–4PM &middot; {siteConfig.address.full}
          </p>
          <p className="sm:hidden">{siteConfig.address.city}, {siteConfig.address.state}</p>
          <a
            href={`tel:${siteConfig.emergencyPhoneRaw}`}
            className="flex items-center gap-1.5 font-semibold text-primary hover:text-primary-300"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            24/7 Emergency: {siteConfig.emergencyPhone}
          </a>
        </div>
      </div>

      <div className="container-tight flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label={`${siteConfig.name} home`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-secondary-900">
            <Sun className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-extrabold text-secondary-900 leading-none">
            Sun Auto<span className="text-primary-500"> Repair</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-primary-600",
                  isActive ? "text-primary-600" : "text-secondary-700"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="outline" size="default">
            <a href={`tel:${siteConfig.phoneRaw}`}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </a>
          </Button>
          <Button asChild size="default">
            <Link href="/contact#booking">Schedule Service</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button asChild variant="outline" size="icon" aria-label="Call now">
            <a href={`tel:${siteConfig.phoneRaw}`}>
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="secondary" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile navigation">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "rounded-md px-3 py-3 text-base font-semibold transition-colors hover:bg-primary-50 hover:text-primary-700",
                        pathname === link.href ? "text-primary-600 bg-primary-50" : "text-secondary-800"
                      )}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-6 flex flex-col gap-3">
                <Button asChild size="lg">
                  <Link href="/contact#booking" onClick={() => setOpen(false)}>
                    Schedule Service
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={`tel:${siteConfig.phoneRaw}`}>
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call {siteConfig.phone}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
