'use client';

import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const routes = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/plans", label: "Compliance plans" },
  { href: "/dashboard/audits", label: "Audits & walkthroughs" },
  { href: "/dashboard/incidents", label: "Incident log" },
  { href: "/dashboard/hazards", label: "Hazards & controls" },
  { href: "/dashboard/crews", label: "Crews & certifications" },
  { href: "/dashboard/resources", label: "Resource library" }
];

export function MobileDashboardNav() {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Open navigation</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 p-0">
        <SheetHeader className="border-b px-6 py-4 text-left">
          <SheetTitle>PrairieGuard</SheetTitle>
          <p className="text-xs text-muted-foreground">
            EHS co-pilot for Iowa agriculture
          </p>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4 py-4">
          {routes.map((route) => {
            const isActive =
              pathname === route.href ||
              (pathname?.startsWith(route.href) && route.href !== "/dashboard");
            return (
              <SheetClose asChild key={route.href}>
                <Link
                  href={route.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  {route.label}
                </Link>
              </SheetClose>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
