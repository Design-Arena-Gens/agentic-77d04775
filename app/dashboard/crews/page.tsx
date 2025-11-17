'use client';

import { useMemo, useState } from "react";
import { CalendarPlus, ClipboardCheck, GraduationCap, MessageSquare, UserCheck2 } from "lucide-react";

import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { demoSites } from "@/data/sites";
import { ScrollArea } from "@/components/ui/scroll-area";

const crewRoster = [
  {
    name: "Grain Handling - Day",
    lead: "Jason Miller",
    certifications: "Confined Space, LOTO",
    renewals: "LOTO refresher due Sept 12",
    status: "Ready"
  },
  {
    name: "Livestock - Evening",
    lead: "Maria Flores",
    certifications: "First Aid, Stockmanship",
    renewals: "Stockmanship drill scheduled Aug 18",
    status: "Attention"
  },
  {
    name: "Field Apps - Custom",
    lead: "Jonah Price",
    certifications: "CDL, HazMat",
    renewals: "HazMat medical card renew by Sept 30",
    status: "Hold"
  }
];

const upcomingTrainings = [
  {
    session: "Grain entrapment rescue drill",
    date: "Aug 25 • 7:30 AM",
    notes: "PrairieGuard drafted briefing, needs photos from last drill."
  },
  {
    session: "Heat illness prevention micro-training",
    date: "Aug 21 • during evening stand-up",
    notes: "SMS reminder queued in English & Spanish."
  }
];

export default function CrewsPage() {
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
          <h1 className="text-2xl font-semibold">Crews & certifications</h1>
          <p className="text-sm text-muted-foreground">
            PrairieGuard keeps everyone current, from respirators to ATV safety, even when you’re in the field.
          </p>
        </div>

        <section>
          <Card>
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-lg">Roster overview</CardTitle>
                <CardDescription>
                  AI syncs HR, safety records, and union requirements in one table.
                </CardDescription>
              </div>
              <Button className="gap-2">
                <UserCheck2 className="h-4 w-4" />
                Add crew member
              </Button>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Crew</TableHead>
                    <TableHead>Lead</TableHead>
                    <TableHead>Certifications</TableHead>
                    <TableHead>Upcoming renewals</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {crewRoster.map((crew) => (
                    <TableRow key={crew.name}>
                      <TableCell className="font-medium">{crew.name}</TableCell>
                      <TableCell>{crew.lead}</TableCell>
                      <TableCell>{crew.certifications}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {crew.renewals}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            crew.status === "Ready"
                              ? "success"
                              : crew.status === "Attention"
                                ? "warning"
                                : "destructive"
                          }
                        >
                          {crew.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <Card>
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-lg">Training pipeline</CardTitle>
                <CardDescription>
                  Voice prompts become training agendas, sign-ins, and quizzes automatically.
                </CardDescription>
              </div>
              <Button variant="outline" className="gap-2">
                <CalendarPlus className="h-4 w-4" />
                Schedule session
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingTrainings.map((training) => (
                <div key={training.session} className="rounded-xl border p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{training.session}</p>
                    <Badge variant="outline">{training.date}</Badge>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">{training.notes}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Crew comms</CardTitle>
              <CardDescription>
                PrairieGuard drafts updates and tracks acknowledgements.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ScrollArea className="h-48 rounded-lg border bg-muted/30 p-3 text-xs text-muted-foreground">
                <p>
                  • Heat stress SMS sent to Livestock - Evening crew. 6/7 acknowledgements logged.
                </p>
                <p className="mt-2">
                  • Bin 4 aeration task summary ready for day shift; awaiting your approval before send.
                </p>
              </ScrollArea>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2">
              <Button className="flex-1 gap-2">
                <MessageSquare className="h-4 w-4" />
                Draft crew message
              </Button>
              <Button variant="secondary" className="flex-1 gap-2">
                <ClipboardCheck className="h-4 w-4" />
                View acknowledgements
              </Button>
            </CardFooter>
          </Card>
        </section>

        <section>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Certification spotlight</CardTitle>
              <CardDescription>
                AI keeps tabs on expirations and suggests who to cross-train next.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border bg-muted/20 p-4 text-sm">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  <p className="font-semibold">Respirator fit test</p>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  PrairieGuard auto-scheduled Story County crew for mobile clinic visit Sept 2. Remind seasonal hires to bring paperwork.
                </p>
              </div>
              <div className="rounded-lg border bg-muted/20 p-4 text-sm">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  <p className="font-semibold">ATV safety recertification</p>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Feedlot hands due Oct 5. AI suggests pairing with drone scouting refresher for efficiency.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
