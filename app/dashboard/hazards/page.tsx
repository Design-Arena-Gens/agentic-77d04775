'use client';

import { useMemo, useState } from "react";
import { ActivitySquare, CheckCircle2, Flame, FlaskConical, MapPin, ThermometerSnowflake } from "lucide-react";

import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { demoSites } from "@/data/sites";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const hazardMatrix = [
  {
    name: "Grain entrapment",
    location: "Bins 3 & 4",
    residualRisk: "Medium",
    controls: ["Rescue kit check weekly", "Daily moisture probe log", "Permit + attendant"]
  },
  {
    name: "Anhydrous ammonia release",
    location: "Nurse tank pad",
    residualRisk: "High",
    controls: ["PPE cart stocked", "Leak detection sensors", "Wind monitor alerts"]
  },
  {
    name: "Livestock handling injuries",
    location: "Feedlot pens 5-7",
    residualRisk: "Medium",
    controls: ["Low-stress handling training", "Chute inspection", "Buddy rule enforcement"]
  }
];

const seasonalWatch = [
  {
    hazard: "Heat stress",
    recommendation: "Enable SMS reminders every 45 minutes when THI > 75",
    icon: ThermometerSnowflake
  },
  {
    hazard: "Chemical drift",
    recommendation: "PrairieGuard flagged breeze > 10 mph after 2 PM. Delay spraying.",
    icon: FlaskConical
  }
];

export default function HazardsPage() {
  const [currentSiteId, setCurrentSiteId] = useState<string>(demoSites[0].id);
  const activeSite = useMemo(
    () => demoSites.find((site) => site.id === currentSiteId) ?? demoSites[0],
    [currentSiteId]
  );

  return (
    <div className="flex flex-1 flex-col">
      <DashboardHeader
        sites={demoSites}
        currentSiteId={currentSiteId}
        onSiteChange={setCurrentSiteId}
      />
      <main className="flex flex-1 flex-col gap-6 px-4 py-6 lg:px-10">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold">Hazards & controls</h1>
          <p className="text-sm text-muted-foreground">
            PrairieGuard keeps a live risk register tied to the real layout of {activeSite.name}.
          </p>
        </div>

        <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <Card>
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-lg">Risk matrix</CardTitle>
                <CardDescription>
                  AI recalculates residual risk as you close actions or weather changes.
                </CardDescription>
              </div>
              <Button variant="outline" className="gap-2">
                <ActivitySquare className="h-4 w-4" />
                Update likelihood
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {hazardMatrix.map((row) => (
                <div key={row.name} className="rounded-xl border p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{row.name}</Badge>
                      <Badge variant="secondary" className="gap-1">
                        <MapPin className="h-3 w-3" />
                        {row.location}
                      </Badge>
                    </div>
                    <Badge variant={row.residualRisk === "High" ? "destructive" : "warning"}>
                      Residual: {row.residualRisk}
                    </Badge>
                  </div>
                  <Separator className="my-3" />
                  <ul className="grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
                    {row.controls.map((control) => (
                      <li key={control} className="rounded-lg border border-dashed bg-muted/20 px-3 py-2">
                        <CheckCircle2 className="mr-2 inline h-3.5 w-3.5 text-primary" />
                        {control}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Seasonal watchlist</CardTitle>
              <CardDescription>
                AI cross-checks NWS data and field operations to keep controls fresh.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-3">
              {seasonalWatch.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.hazard} className="rounded-lg border bg-muted/20 p-3">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-primary" />
                      <p className="text-sm font-semibold">{item.hazard}</p>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{item.recommendation}</p>
                  </div>
                );
              })}
            </CardContent>
            <div className="border-t p-4">
              <Button variant="secondary" className="w-full">
                Generate hazard briefing
              </Button>
            </div>
          </Card>
        </section>

        <section>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Control library</CardTitle>
              <CardDescription>
                Every engineered, administrative, and PPE control PrairieGuard maintains.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-60 rounded-lg border bg-muted/30 p-4">
                <div className="space-y-3 text-xs text-muted-foreground">
                  <p>
                    • {activeSite.name}: Aeration automation ties to weather radar. AI pauses operations when lightning is within 5 miles.
                  </p>
                  <p>
                    • Feedlot: Cooling stations mapped with QR codes that crews scan for maintenance logs.
                  </p>
                  <p>
                    • Grain Campus: Ventilation fans configured with PrairieGuard’s energy-saving mode, preventing condensation while conserving electricity.
                  </p>
                  <p>
                    • Field operations: AI updates pesticide record of application and tells you the next re-entry interval for each crop.
                  </p>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
