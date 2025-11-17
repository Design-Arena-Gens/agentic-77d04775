'use client';

import { useMemo, useState } from "react";
import { BookOpen, CloudDownload, FileSearch, Library, LinkIcon, Newspaper } from "lucide-react";

import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { demoSites } from "@/data/sites";
import { ScrollArea } from "@/components/ui/scroll-area";

const resourceLibrary = [
  {
    title: "Iowa Farm Safety Checklist",
    type: "Checklist",
    description: "PrairieGuard customized for {site} with bin entry, manure handling, and equipment lockout steps.",
    updated: "Updated Aug 12"
  },
  {
    title: "OSHA 1910 Grain Handling Pocket Guide",
    type: "Reference",
    description: "AI summarised critical sections and cross-linked to your SOPs.",
    updated: "Updated Aug 9"
  },
  {
    title: "Heat Stress Response Script (Spanish & English)",
    type: "Communication",
    description: "Printable and SMS-ready script for seasonal crew briefings.",
    updated: "Updated Aug 7"
  }
];

const feeds = [
  {
    source: "Iowa State Extension – Farm Safety",
    headline: "Harvest 2024: Dust, fatigue, and equipment maintenance reminders",
    summary: "PrairieGuard highlights key updates and adds them to your fall prep checklist."
  },
  {
    source: "IDNR Field Office 5 Alert",
    headline: "Stormwater inspection focus on farmyards after heavy rainfall",
    summary: "AI suggests documenting runoff controls before next front arrives."
  }
];

export default function ResourcesPage() {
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
          <h1 className="text-2xl font-semibold">Resource library</h1>
          <p className="text-sm text-muted-foreground">
            PrairieGuard curates Iowa-focused safety references, auto-updated and easy to hand to crews.
          </p>
        </div>

        <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-lg">Documents</CardTitle>
                <CardDescription>Search anything—AI keeps everything organized and current.</CardDescription>
              </div>
              <div className="flex w-full max-w-xs items-center gap-2">
                <Input placeholder="Search playbooks, SOPs, forms…" />
                <Button variant="secondary" className="gap-2">
                  <FileSearch className="h-4 w-4" />
                  Search
                </Button>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              {resourceLibrary.map((resource) => (
                <div key={resource.title} className="rounded-xl border bg-muted/20 p-4">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="uppercase tracking-wide">{resource.type}</span>
                    <span>{resource.updated}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold">{resource.title}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {resource.description.replace("{site}", activeSite.name)}
                  </p>
                  <Button variant="outline" size="sm" className="mt-3 w-full gap-2">
                    <CloudDownload className="h-4 w-4" />
                    Download PDF
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Live feeds</CardTitle>
              <CardDescription>PrairieGuard distills news, weather, and regulatory updates.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ScrollArea className="h-60 rounded-lg border bg-muted/20 p-3 space-y-3">
                {feeds.map((item) => (
                  <div key={item.headline} className="rounded-lg border bg-background p-3 text-xs text-muted-foreground">
                    <p className="flex items-center gap-2 text-[11px] uppercase">
                      <Newspaper className="h-3.5 w-3.5 text-primary" />
                      {item.source}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-foreground">{item.headline}</p>
                    <p className="mt-1">{item.summary}</p>
                    <Button variant="link" className="mt-1 h-auto p-0 text-xs">
                      Open source
                    </Button>
                  </div>
                ))}
              </ScrollArea>
            </CardContent>
            <div className="border-t p-4">
              <Button variant="secondary" className="w-full gap-2">
                <Library className="h-4 w-4" />
                Manage subscriptions
              </Button>
            </div>
          </Card>
        </section>

        <section>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Trusted partners</CardTitle>
              <CardDescription>
                Quick access to Iowa agencies and safety resources PrairieGuard references.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border bg-muted/20 p-4 text-sm">
                <div className="flex items-center gap-2">
                  <LinkIcon className="h-4 w-4 text-primary" />
                  <p className="font-semibold">Iowa State University Extension</p>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Seasonal toolkits, training modules, and hotline numbers.
                </p>
                <Button variant="outline" size="sm" className="mt-3 w-full">
                  Visit site
                </Button>
              </div>
              <div className="rounded-lg border bg-muted/20 p-4 text-sm">
                <div className="flex items-center gap-2">
                  <LinkIcon className="h-4 w-4 text-primary" />
                  <p className="font-semibold">Iowa DNR</p>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Manure management, stormwater, and air quality references.
                </p>
                <Button variant="outline" size="sm" className="mt-3 w-full">
                  Visit site
                </Button>
              </div>
              <div className="rounded-lg border bg-muted/20 p-4 text-sm">
                <div className="flex items-center gap-2">
                  <LinkIcon className="h-4 w-4 text-primary" />
                  <p className="font-semibold">OSHA Region 7</p>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Compliance assistance, consultation requests, enforcement updates.
                </p>
                <Button variant="outline" size="sm" className="mt-3 w-full">
                  Visit site
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
