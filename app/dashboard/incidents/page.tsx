'use client';

import { useMemo, useState } from "react";
import { AlertTriangle, BarChart3, FileCheck, Filter, PlusCircle } from "lucide-react";

import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { demoSites } from "@/data/sites";

const incidentRows = [
  {
    id: "INC-204",
    date: "Aug 12",
    type: "Near miss",
    crew: "Grain Handling - Day",
    summary: "Slip near grain leg platform after storm",
    status: "Pending review"
  },
  {
    id: "INC-203",
    date: "Aug 8",
    type: "First aid",
    crew: "Maintenance",
    summary: "Hand laceration during auger service",
    status: "Closed"
  },
  {
    id: "INC-202",
    date: "Observation",
    crew: "Livestock - Evening",
    summary: "Heat stress warning triggered at Pen 7",
    status: "Action assigned"
  }
];

const insights = [
  {
    title: "Weather-related near misses up 2x this week",
    detail: "PrairieGuard suggests adding pre-shift hydration checks and ladder inspections after storms."
  },
  {
    title: "Top contributing hazard: Dust accumulation",
    detail: "Three incidents reference dust build-up. AI recommends adjusting housekeeping cadence before harvest."
  }
];

export default function IncidentsPage() {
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
          <h1 className="text-2xl font-semibold">Incident insights</h1>
          <p className="text-sm text-muted-foreground">
            PrairieGuard transcribes calls, converts field notes, and drafts OSHA 300 logs in seconds.
          </p>
        </div>

        <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <Card>
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-lg">Incident register</CardTitle>
                <CardDescription>
                  Filter by crew, hazard, weather, or regulatory category.
                </CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" className="gap-2">
                  <Filter className="h-4 w-4" />
                  Filters
                </Button>
                <Button className="gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Log incident
                </Button>
              </div>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Crew</TableHead>
                    <TableHead>Summary</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {incidentRows.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-medium">{row.id}</TableCell>
                      <TableCell>{row.date}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{row.type}</Badge>
                      </TableCell>
                      <TableCell>{row.crew}</TableCell>
                      <TableCell>{row.summary}</TableCell>
                      <TableCell>
                        <Badge variant={row.status === "Closed" ? "success" : "warning"}>
                          {row.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">AI insights</CardTitle>
              <CardDescription>
                PrairieGuard scans trends across sites, crews, and hazard types.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              {insights.map((insight) => (
                <div key={insight.title} className="rounded-lg border bg-muted/30 p-3">
                  <p className="text-sm font-semibold">{insight.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{insight.detail}</p>
                </div>
              ))}
            </CardContent>
            <div className="border-t p-4">
              <Button variant="secondary" className="w-full gap-2">
                <BarChart3 className="h-4 w-4" />
                Open analytics
              </Button>
            </div>
          </Card>
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">AI OSHA log assistant</CardTitle>
              <CardDescription>
                Automatically fills OSHA 300/300A using your confirmations.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                PrairieGuard has prefilled 3 incident forms this month. Review classification, lost days, and restricted duty suggestions generated from your chat confirmations.
              </p>
              <ScrollArea className="h-36 rounded-lg border bg-muted/30 p-3">
                <p className="text-xs">
                  • INC-203 flagged as recordable due to restricted duty. AI drafted notice for insurer.<br />
                  • Seasonal worker slip (INC-204) categorized as near miss. AI recommended adding to safety talk.
                </p>
              </ScrollArea>
            </CardContent>
            <div className="border-t p-4">
              <Button className="w-full gap-2">
                <FileCheck className="h-4 w-4" />
                Review OSHA log
              </Button>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Incident readiness</CardTitle>
              <CardDescription>
                Gear and emergency contacts PrairieGuard keeps on hand.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="rounded-lg border p-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-primary" />
                  <p className="text-sm font-semibold">Emergency checklist</p>
                </div>
                <p className="mt-1 text-xs">
                  Weather alerts routed to {activeSite.name}, medevac numbers verified weekly, SDS binder cached offline.
                </p>
              </div>
              <div className="rounded-lg border p-3">
                <p className="text-sm font-semibold">Crew briefing kit</p>
                <p className="mt-1 text-xs">
                  PrairieGuard stores translated briefings in Spanish and English with automatic SMS follow-up for seasonal crews.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
