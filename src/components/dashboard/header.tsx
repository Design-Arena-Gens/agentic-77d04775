'use client';

import { Bell, BookOpenCheck, Headset, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SiteSwitcher } from "@/components/site-switcher";
import { Badge } from "@/components/ui/badge";

type Site = {
  id: string;
  name: string;
  county: string;
  type: "row crop" | "livestock" | "storage" | "processing";
  status: "stable" | "attention" | "investigate";
};

type DashboardHeaderProps = {
  sites: Site[];
  currentSiteId: string;
  onSiteChange: (id: string) => void;
};

export function DashboardHeader({
  sites,
  currentSiteId,
  onSiteChange
}: DashboardHeaderProps) {
  const activeSite = sites.find((site) => site.id === currentSiteId);
  return (
    <header className="flex w-full flex-col gap-4 border-b bg-background/60 px-6 py-4 backdrop-blur lg:px-10">
      <div className="flex flex-wrap items-center gap-4">
        <SiteSwitcher sites={sites} value={currentSiteId} onChange={onSiteChange} />
        <Separator orientation="vertical" className="hidden h-6 lg:block" />
        <div className="flex flex-1 items-center gap-2 text-sm text-muted-foreground">
          <Badge variant="outline" className="uppercase tracking-wide">
            {activeSite?.type ?? "site"}
          </Badge>
          {activeSite && (
            <p>
              Weather hold until 11:00 AM for high winds in {activeSite.county} County.
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-4 w-4" />
            <span className="sr-only">Notifications</span>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" className="gap-2">
                <Sparkles className="h-4 w-4" />
                AI Playbooks
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72">
              <DropdownMenuLabel>Recommended playbooks</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex flex-col items-start gap-1">
                <p className="text-sm font-medium">Pre-harvest night shift prep</p>
                <p className="text-xs text-muted-foreground">
                  Review lighting, fatigue controls, and combine lock-out steps.
                </p>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start gap-1">
                <p className="text-sm font-medium">Confined space entry review</p>
                <p className="text-xs text-muted-foreground">
                  AI drafted checklist aligned with OSHA 1910.146 & Iowa State guidance.
                </p>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Headset className="h-4 w-4" />
            <span className="sr-only">Support</span>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-2">
                <Avatar className="h-8 w-8 border border-primary/40 bg-primary/10">
                  <AvatarFallback>KC</AvatarFallback>
                </Avatar>
                <span className="hidden text-sm font-medium sm:inline">Kaitlyn Carr</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="gap-2">
                <BookOpenCheck className="h-4 w-4" />
                Training records
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2">
                <Headset className="h-4 w-4" />
                Support
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
