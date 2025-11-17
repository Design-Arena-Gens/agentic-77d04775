'use client';

import { useMemo, useState } from "react";
import { FileSpreadsheet, PencilRuler, RefreshCw, ShieldCheck } from "lucide-react";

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
import { Separator } from "@/components/ui/separator";

const compliancePlaybooks = [
  {
    title: "OSHA Grain Handling Program",
    status: "Needs review",
    updated: "Updated by AI Aug 10",
    summary:
      "PrairieGuard refreshed SOPs for bin entry, LOTO, and fire protection. Requires supervisor sign-off before publishing."
  },
  {
    title: "Iowa DNR Manure Management Plan",
    status: "On track",
    updated: "Draft ready Aug 14",
    summary:
      "Nutrient application tables bridged with soil samples, weather windows, and field restrictions. AI pre-filled IDNR submission PDF."
  },
  {
    title: "DOT Farm Vehicle Compliance",
    status: "Needs documents",
    updated: "AI flagged missing CDL medical cards",
    summary:
      "PrairieGuard pulled expiration dates from crew records. Reminder emails scheduled for drivers 30 days out."
  }
];

const planMilestones = [
  {
    label: "Emergency action plan",
    progress: "85% complete",
    actions: ["Confirm storm shelter map update", "Attach radio drill recording"]
  },
  {
    label: "Chemical hygiene program",
    progress: "72% complete",
    actions: ["Upload new SDS sheets", "Verify storage ventilation calculations"]
  }
];

export default function PlansPage() {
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
          <h1 className="text-2xl font-semibold tracking-tight">
            Compliance planning for {activeSite.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            PrairieGuard keeps all programs aligned with Iowa and federal requirements. Review AI updates and publish to your crews.
          </p>
        </div>

        <section className="grid gap-4 lg:grid-cols-3">
          {compliancePlaybooks.map((playbook) => (
            <Card key={playbook.title} className="flex flex-col">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <CardTitle className="text-lg">{playbook.title}</CardTitle>
                  <Badge variant={playbook.status === "On track" ? "success" : "warning"}>
                    {playbook.status}
                  </Badge>
                </div>
                <CardDescription>{playbook.updated}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between gap-4">
                <p className="text-sm text-muted-foreground">{playbook.summary}</p>
                <Button variant="outline" className="w-full">
                  Open plan
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <Card>
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-lg">AI plan builder</CardTitle>
                <CardDescription>
                  Generate or refresh program sections with a single prompt.
                </CardDescription>
              </div>
              <Button className="gap-2">
                <PencilRuler className="h-4 w-4" />
                Draft new section
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl border bg-muted/20 p-4">
                <p className="text-sm font-medium">Prompt suggestion</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  “Build a fall grain entrapment prevention plan for {activeSite.name}, referencing OSHA CFR 1910.272 and Iowa State University extension best practices.”
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">Policy text</p>
                    <Badge variant="outline" className="text-xs">
                      Draft ready
                    </Badge>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    AI prepared a 4-page update with roles, responsibilities, and escalation steps calibrated for a 12-person crew.
                  </p>
                </div>
                <div className="rounded-lg border p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">Training agenda</p>
                    <Badge variant="outline" className="text-xs">
                      Needs review
                    </Badge>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Slides and facilitator notes auto-generated. Add local photos before publishing.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Milestones</CardTitle>
              <CardDescription>PrairieGuard tracks critical program elements.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {planMilestones.map((item) => (
                <div key={item.label} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold">{item.label}</p>
                    <Badge variant="outline">{item.progress}</Badge>
                  </div>
                  <Separator className="my-3" />
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    {item.actions.map((action) => (
                      <li key={action}>• {action}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </CardContent>
            <div className="mt-auto border-t p-4">
              <Button variant="secondary" className="w-full">
                <RefreshCw className="mr-2 h-4 w-4" />
                Sync with regulations
              </Button>
            </div>
          </Card>
        </section>

        <section>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Program crosswalk</CardTitle>
              <CardDescription>
                PrairieGuard maps each plan across OSHA, EPA, and IDNR requirements.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border p-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <p className="text-sm font-semibold">OSHA 29 CFR Part 1910</p>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Confined spaces, grain handling facilities, and hazard communication modules linked with site SOPs.
                </p>
              </div>
              <div className="rounded-lg border p-4">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="h-4 w-4 text-primary" />
                  <p className="text-sm font-semibold">Iowa DNR Title II</p>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Nutrient management, stormwater pollution prevention, and manure land application logs synchronized.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
