import type { ReactNode } from "react";

import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { MobileDashboardNav } from "@/components/dashboard/mobile-nav";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <DashboardSidebar />
      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between border-b px-4 py-3 lg:hidden">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold">PrairieGuard</p>
            <p className="text-xs text-muted-foreground">
              EHS co-pilot for Iowa farms
            </p>
          </div>
          <MobileDashboardNav />
        </div>
        {children}
      </div>
    </div>
  );
}
