'use client';

import { useMemo, useState } from "react";
import { CalendarCheck2, ClipboardList, FileText, Map, Mic, Send, Sparkles } from "lucide-react";

import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { demoSites } from "@/data/sites";

const walkthroughs = [
  {
    title: "Monthly bin entry audit",
    date: "Aug 16 · 8:00 AM",
    owner: "Jason Miller",
    status: "In preparation",
    details:
      "AI prefilled checklist with ventilation logs, PPE inspection, and rescue plan verification specific to Story County North."
  },
  {
    title: "Quarterly feedlot safety walk",
    date: "Aug 21 · 2:30 PM",
    owner: "Maria Flores",
    status: "Needs photos",
    details:
      "PrairieGuard drafted observation sections covering animal handling, pen maintenance, and chemical storage."
  }
];

const auditFindings = [
  {
    category: "Electrical",
    severity: "Medium",
    finding: "Damaged extension cord by dryer fan",
    status: "AI created work order · awaiting materials"
  },
  {
    category: "Housekeeping",
    severity: "High",
    finding: "Grain dust accumulation near leg pit",
    status: "Immediate clean-up assigned · follow-up photo required"
  },
  {
    category: "Documentation",
    severity: "Low",
    finding: "Missing signatures on confined space permits",
    status: "PrairieGuard flagged for digital signature capture"
  }
];

export default function AuditsPage() {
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
          <h1 className="text-2xl font-semibold">Audits & walkthroughs</h1>
          <p className="text-sm text-muted-foreground">
            PrairieGuard pre-builds audit templates aligned with Iowa State University Extension guidance so you walk the site, talk, and approve.
          </p>
        </div>

        <section className="grid gap-4 lg:grid-cols-[3fr_2fr]">
          <Card>
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-lg">Upcoming walkthroughs</CardTitle>
                <CardDescription>
                  AI tunes each audit to site history, hazards, and regulatory focus.
                </CardDescription>
              </div>
              <Button className="gap-2">
                <CalendarCheck2 className="h-4 w-4" />
                Schedule new audit
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {walkthroughs.map((item) => (
                <div key={item.title} className="rounded-xl border p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{item.title}</p>
                    <Badge variant="outline" className="text-xs">
                      {item.status}
                    </Badge>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">{item.date}</p>
                  <p className="mt-2 text-xs text-muted-foreground">Lead: {item.owner}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{item.details}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Walkthrough brief</CardTitle>
              <CardDescription>
                PrairieGuard preps the crew with AI-generated context.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col">
              <ScrollArea className="h-48 rounded-lg border bg-muted/20 p-4 text-sm text-muted-foreground">
                <p>
                  {activeSite.name} — Key focus areas this month:
                </p>
                <ul className="mt-2 space-y-2">
                  <li>• Confirm bin entry permits include lightning hold note.</li>
                  <li>• Verify confined space monitors are calibrated (due Aug 20).</li>
                  <li>• Capture photos of auger guarding improvements since last inspection.</li>
                </ul>
                <p className="mt-3">
                  PrairieGuard will transcribe voice notes and auto-tag them to each finding.
                </p>
              </ScrollArea>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2">
              <Button className="flex-1 gap-2">
                <Mic className="h-4 w-4" />
                Start voice notes
              </Button>
              <Button variant="outline" className="flex-1 gap-2">
                <Map className="h-4 w-4" />
                Open route map
              </Button>
            </CardFooter>
          </Card>
        </section>

        <section className="grid gap-4 lg:grid-cols-[2fr_3fr]">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">AI audit writer</CardTitle>
              <CardDescription>
                Summaries pulled from transcripts, photos, and sensor data.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Textarea rows={8} value={`PrairieGuard AI Summary:\n- Dust accumulation still present by Bin 4 leg pit. Assigned clean-up with verification photo.\n- Temporary cord powering dryer fan frayed; tagged out and replacement on order.\n- Crew reinforced on 3-point contact during climbs. Follow-up safety talk scheduled for Monday.`} readOnly />
              <p className="text-xs text-muted-foreground">
                Edit to add nuance or local notes. AI keeps the regulatory formatting tidy for OSHA, IDNR, and insurers.
              </p>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2">
              <Button className="flex-1 gap-2">
                <Sparkles className="h-4 w-4" />
                Polish report
              </Button>
              <Button variant="secondary" className="flex-1 gap-2">
                <Send className="h-4 w-4" />
                Send to stakeholders
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-lg">Findings dashboard</CardTitle>
                <CardDescription>
                  AI routes each item to the right person with due dates.
                </CardDescription>
              </div>
              <Button variant="outline" className="gap-2">
                <FileText className="h-4 w-4" />
                Export CSV
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {auditFindings.map((finding) => (
                <div key={finding.finding} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs uppercase">
                        {finding.category}
                      </Badge>
                      <Badge variant={finding.severity === "High" ? "destructive" : "warning"}>
                        {finding.severity}
                      </Badge>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {finding.status}
                    </Badge>
                  </div>
                  <p className="mt-3 text-sm font-medium">{finding.finding}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
