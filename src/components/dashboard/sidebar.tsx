'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ActivitySquare,
  ClipboardList,
  LifeBuoy,
  Mic,
  Radar,
  ShieldCheck,
  Sprout,
  Tractor
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";

const routes = [
  { href: "/dashboard", label: "Overview", icon: Radar },
  { href: "/dashboard/plans", label: "Compliance plans", icon: ClipboardList },
  { href: "/dashboard/audits", label: "Audits & walkthroughs", icon: ShieldCheck },
  { href: "/dashboard/incidents", label: "Incident log", icon: ActivitySquare },
  { href: "/dashboard/hazards", label: "Hazards & controls", icon: Sprout },
  { href: "/dashboard/crews", label: "Crews & certifications", icon: Tractor },
  { href: "/dashboard/resources", label: "Resource library", icon: LifeBuoy }
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 border-r bg-muted/30 lg:flex lg:flex-col">
      <div className="flex items-center gap-3 border-b px-6 py-5">
        <Avatar className="h-10 w-10 border border-primary/40 bg-primary/10">
          <AvatarFallback>PG</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-semibold tracking-tight">PrairieGuard</p>
          <p className="text-xs text-muted-foreground">Iowa EHS co-pilot</p>
        </div>
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="flex flex-col gap-1">
          {routes.map((route) => {
            const isActive =
              pathname === route.href ||
              (pathname?.startsWith(route.href) && route.href !== "/dashboard");
            const Icon = route.icon;
            return (
              <Button
                key={route.href}
                asChild
                variant={isActive ? "default" : "ghost"}
                className={cn("justify-start gap-3 rounded-lg", isActive ? "" : "text-muted-foreground")}
              >
                <Link href={route.href}>
                  <Icon className="h-4 w-4" />
                  {route.label}
                </Link>
              </Button>
            );
          })}
        </nav>
      </ScrollArea>

      <div className="border-t px-4 py-5">
        <Button variant="secondary" className="w-full gap-2">
          <Mic className="h-4 w-4" />
          Start voice session
        </Button>
      </div>
    </aside>
  );
}
