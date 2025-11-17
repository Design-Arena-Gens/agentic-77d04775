'use client';

import { LandPlot, Leaf, MapPin } from "lucide-react";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

type SiteSwitcherProps = {
  sites: {
    id: string;
    name: string;
    county: string;
    type: "row crop" | "livestock" | "storage" | "processing";
    status: "stable" | "attention" | "investigate";
  }[];
  value: string;
  onChange: (id: string) => void;
};

const statusMap: Record<SiteSwitcherProps["sites"][number]["status"], { label: string; variant: "success" | "warning" | "destructive" | "secondary" }> =
  {
    stable: { label: "All clear", variant: "success" },
    attention: { label: "Needs follow-up", variant: "warning" },
    investigate: { label: "Under review", variant: "destructive" }
  };

export function SiteSwitcher({ sites, value, onChange }: SiteSwitcherProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[240px] gap-2">
        <Leaf className="h-4 w-4 text-primary" />
        <SelectValue placeholder="Select a site" />
      </SelectTrigger>
      <SelectContent>
        {sites.map((site) => (
        <SelectItem key={site.id} value={site.id} className="flex items-start gap-2">
            <div className="flex w-full flex-col gap-1">
              <div className="flex items-center justify-between text-sm font-semibold text-foreground">
                <div className="flex items-center gap-2">
                  <LandPlot className="h-4 w-4 text-primary" />
                  {site.name}
                </div>
                <Badge variant={statusMap[site.status].variant}>{statusMap[site.status].label}</Badge>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {site.county} County
                </span>
                <span className="capitalize">{site.type}</span>
              </div>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
