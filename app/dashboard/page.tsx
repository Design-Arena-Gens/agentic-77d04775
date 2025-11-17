'use client';

import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ClipboardCheck,
  Droplets,
  FileText,
  Flame,
  Mic,
  Radar,
  Shield,
  Truck
} from "lucide-react";

import { DashboardHeader } from "@/components/dashboard/header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { demoSites } from "@/data/sites";

const sites = demoSites;

const activeTasks = [
  {
    title: "Respirator fit testing for fumigation crew",
    due: "Due in 3 days",
    priority: "High",
    status: "AI drafted protocol – needs supervisor sign-off"
  },
  {
    title: "Bin climb rescue drill documentation",
    due: "Scheduled Friday",
    priority: "Medium",
    status: "AI generated checklist – pending crew roster"
  },
  {
    title: "Anhydrous ammonia nurse tanks inspection",
    due: "Next week",
    priority: "High",
    status: "AI working plan – waiting on equipment photos"
  }
];

const recentIncidents = [
  {
    date: "Aug 12",
    category: "Near miss",
    summary: "Slip while working near grain leg after rainfall",
    action: "AI recommended new anti-slip mats, supervisor review complete."
  },
  {
    date: "Aug 8",
    category: "Injury - First aid",
    summary: "Minor hand laceration during auger maintenance",
    action: "AI drafted toolbox talk and PPE refresher, awaiting crew acknowledgement."
  }
];

const hazardPortfolio = [
  {
    hazard: "Confined space entry (grain bins)",
    controls: "Ventilation, atmospheric monitor, attendant roster",
    status: "Controls updated Aug 10 – verify rescue kit inventory",
    icon: Flame
  },
  {
    hazard: "Chemical handling (anhydrous ammonia)",
    controls: "CGA G-2 compliant PPE, nurse tank maintenance log",
    status: "Pre-harvest inspection due in 4 days",
    icon: Droplets
  },
  {
    hazard: "Livestock handling (feedlot)",
    controls: "Calm handling SOP, squeeze chute maintenance",
    status: "Behavioral training scheduled Aug 18",
    icon: Truck
  }
];

const aiSnippets = [
  {
    title: "Story County Night Shift Briefing",
    content:
      "Wind gusts forecast above 30 mph. Delay bin entries, deploy additional lighting, ensure radios on channel 3. Drafted by PrairieGuard AI."
  },
  {
    title: "Feedlot Heat Stress Monitor",
    content:
      "THI at 77 by 2 PM. Rotate crews every 45 min, ensure shade tents at Pen 4. Cooling checklist auto-generated."
  }
];

export default function DashboardPage() {
  const [currentSiteId, setCurrentSiteId] = useState<string>(sites[0].id);
  const activeSite = useMemo(
    () => sites.find((site) => site.id === currentSiteId) ?? sites[0],
    [currentSiteId]
  );

  return (
    <div className="flex flex-1 flex-col">
      <DashboardHeader
        sites={sites}
        currentSiteId={currentSiteId}
        onSiteChange={setCurrentSiteId}
      />
      <main className="flex flex-1 flex-col gap-6 px-4 py-6 lg:px-10">
        <section className="grid gap-4 md:grid-cols-3">
          <Card className="bg-primary/5">
            <CardHeader className="space-y-1">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Radar className="h-4 w-4 text-primary" />
                Site readiness
              </CardTitle>
              <CardDescription>
                Live compliance posture for {activeSite.name}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-semibold">92%</span>
                <Badge variant="success">Safe to operate</Badge>
              </div>
              <div className="space-y-2 text-sm">
                <p className="flex items-center justify-between">
                  <span>Open corrective actions</span>
                  <span className="font-medium">3</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>Upcoming regulatory deadlines</span>
                  <span className="font-medium">2</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>AI monitoring alerts</span>
                  <span className="font-medium text-amber-600">Severe weather flag</span>
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="space-y-1">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Shield className="h-4 w-4 text-primary" />
                Human-in-the-loop queue
              </CardTitle>
              <CardDescription>AI-drafted work items waiting on review.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeTasks.map((task) => (
                <div key={task.title} className="rounded-lg border p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{task.title}</p>
                      <p className="text-xs text-muted-foreground">{task.status}</p>
                    </div>
                    <Badge variant={task.priority === "High" ? "destructive" : "secondary"}>
                      {task.priority}
                    </Badge>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">{task.due}</p>
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                Review & approve AI drafts
              </Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader className="space-y-1">
              <CardTitle className="flex items-center gap-2 text-lg">
                <ClipboardCheck className="h-4 w-4 text-primary" />
                Upcoming walkthroughs
              </CardTitle>
              <CardDescription>Calendar synced with agronomy & livestock schedules.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="rounded-lg border p-3">
                <p className="font-semibold">Aug 15 · Chemical shed inspection</p>
                <p className="text-xs text-muted-foreground">
                  AI prepared SDS binder update & PPE audit. Review before arrival.
                </p>
              </div>
              <div className="rounded-lg border p-3">
                <p className="font-semibold">Aug 18 · Feedlot heat stress audit</p>
                <p className="text-xs text-muted-foreground">
                  PrairieGuard assigned cooling station tasks to evening crew.
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="secondary" className="w-full">
                Sync with Outlook
              </Button>
            </CardFooter>
          </Card>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-lg">PrairieGuard workspace</CardTitle>
                <CardDescription>
                  Talk through incidents, tasks, or planning. AI transcribes and drafts next steps instantly.
                </CardDescription>
              </div>
              <Button variant="secondary" className="gap-2">
                <Mic className="h-4 w-4" />
                Start voice capture
              </Button>
            </CardHeader>
            <CardContent className="grid gap-4">
              <ScrollArea className="h-72 rounded-lg border bg-muted/40 p-4">
                <div className="space-y-4 text-sm">
                  <div className="flex flex-col gap-2">
                    <p className="font-semibold text-primary">You</p>
                    <div className="rounded-lg bg-background p-3 shadow-sm">
                      We spotted condensation inside Bin 4 during this morning’s check. Any recommendations?
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="font-semibold text-emerald-600">PrairieGuard AI</p>
                    <div className="rounded-lg bg-primary/5 p-3 shadow-sm">
                      <p>
                        Logged as a moisture control alert for Story County North. Recommend immediate aeration cycle
                        and moisture probe readings. Generated task list for maintenance crew with PPE reminder and
                        lock-out steps. Would you like me to assign it to the day shift?
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="font-semibold text-primary">You</p>
                    <div className="rounded-lg bg-background p-3 shadow-sm">
                      Yes, assign to day shift. Also note the nearby lightning strikes this afternoon.
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="font-semibold text-emerald-600">PrairieGuard AI</p>
                    <div className="rounded-lg bg-primary/5 p-3 shadow-sm">
                      Added weather hold to exterior bin ladder tasks until lightning risk clears. Scheduling aeration for 5 PM.
                      Drafted an SMS summary for crew leads. Ready to send when you confirm.
                    </div>
                  </div>
                </div>
              </ScrollArea>
              <div className="space-y-3 rounded-lg border p-4">
                <Tabs defaultValue="chat">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="chat">Chat</TabsTrigger>
                    <TabsTrigger value="note">Log summary</TabsTrigger>
                  </TabsList>
                  <TabsContent value="chat" className="mt-4 space-y-3">
                    <Input placeholder="Ask PrairieGuard to draft, assign, or summarize…" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Attach photo or file</span>
                      <span>Press Enter to send • Shift+Enter for new line</span>
                    </div>
                  </TabsContent>
                  <TabsContent value="note" className="mt-4 space-y-3">
                    <Textarea rows={4} placeholder="AI drafted handoff notes. Edit or add context before sharing with crews." />
                    <Button className="w-full">Save note to site log</Button>
                  </TabsContent>
                </Tabs>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent incidents & near misses</CardTitle>
                <CardDescription>Auto-summarized with recommended controls.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentIncidents.map((incident) => (
                  <div key={incident.summary} className="rounded-lg border p-3">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{incident.date}</span>
                      <Badge variant="outline">{incident.category}</Badge>
                    </div>
                    <p className="mt-2 text-sm font-medium">{incident.summary}</p>
                    <p className="text-xs text-muted-foreground">{incident.action}</p>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  View full incident register
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">AI quick drafts</CardTitle>
                <CardDescription>Saved answers ready to share.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {aiSnippets.map((snippet) => (
                  <div key={snippet.title} className="rounded-lg border bg-muted/30 p-3">
                    <p className="text-sm font-semibold">{snippet.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{snippet.content}</p>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button variant="secondary" className="w-full">
                  Export to PDF
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Hazard portfolio pulse</CardTitle>
              <CardDescription>
                High-impact hazards tracked for {activeSite.name}.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {hazardPortfolio.map((hazard) => {
                const Icon = hazard.icon;
                return (
                  <div key={hazard.hazard} className="flex items-start gap-3 rounded-lg border p-3">
                    <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="space-y-1 text-sm">
                      <p className="font-semibold">{hazard.hazard}</p>
                      <p className="text-xs text-muted-foreground">{hazard.controls}</p>
                      <Badge variant="outline" className="text-xs">
                        {hazard.status}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Crew readiness</CardTitle>
              <CardDescription>Certifications, weather holds, and fatigue flags.</CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Crew</TableHead>
                    <TableHead>Next task</TableHead>
                    <TableHead>Certifications</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <div className="text-sm font-medium">Grain Handling - Day</div>
                      <div className="text-xs text-muted-foreground">Lead: Jason Miller</div>
                    </TableCell>
                    <TableCell className="text-sm">Bin aeration check</TableCell>
                    <TableCell className="text-xs text-muted-foreground">Confined Space, LOTO</TableCell>
                    <TableCell>
                      <Badge variant="success">Cleared</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <div className="text-sm font-medium">Livestock - Evening</div>
                      <div className="text-xs text-muted-foreground">Lead: Maria Flores</div>
                    </TableCell>
                    <TableCell className="text-sm">Heat stress monitoring</TableCell>
                    <TableCell className="text-xs text-muted-foreground">First Aid, ATV Safety</TableCell>
                    <TableCell>
                      <Badge variant="warning">Hydrate hourly</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <div className="text-sm font-medium">Field - Custom App</div>
                      <div className="text-xs text-muted-foreground">Lead: Jonah Price</div>
                    </TableCell>
                    <TableCell className="text-sm">Anhydrous nurse tank prep</TableCell>
                    <TableCell className="text-xs text-muted-foreground">CDL, HazMat</TableCell>
                    <TableCell>
                      <Badge variant="destructive">Weather hold</Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        <section className="rounded-2xl border bg-muted/20">
          <div className="grid gap-0 lg:grid-cols-3">
            <div className="space-y-2 p-6">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-primary" />
                <p className="text-sm font-semibold uppercase tracking-wide">
                  Compliance radar
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                AI keeps tabs on upcoming Iowa-specific regulations and deadlines.
              </p>
            </div>
            <Separator className="hidden lg:block" orientation="vertical" />
            <div className="lg:col-span-2">
              <div className="grid gap-0 divide-y lg:grid-cols-2 lg:divide-x lg:divide-y-0">
                <div className="space-y-2 p-6">
                  <p className="text-xs uppercase text-muted-foreground">Next 7 days</p>
                  <p className="text-sm font-semibold">Manure management plan submission</p>
                  <p className="text-xs text-muted-foreground">
                    PrairieGuard drafted the updated plan. Needs review before filing with IDNR.
                  </p>
                  <Button variant="outline" size="sm">
                    Review plan
                  </Button>
                </div>
                <div className="space-y-2 p-6">
                  <p className="text-xs uppercase text-muted-foreground">Next 30 days</p>
                  <p className="text-sm font-semibold">OSHA grain handling refresher</p>
                  <p className="text-xs text-muted-foreground">
                    AI generated training deck and attendance sheet. Schedule with union steward.
                  </p>
                  <Button variant="outline" size="sm">
                    Assign session
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
