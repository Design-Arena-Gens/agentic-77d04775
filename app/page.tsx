import Link from "next/link";
import { ArrowRight, MessageSquare, Waves, WheatOff, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const highlights = [
  {
    title: "Compliance Readiness",
    description:
      "Keep OSHA, EPA, Iowa DNR, and USDA standards aligned with your fields, barns, grain facilities, and livestock operations."
  },
  {
    title: "Human-in-the-Loop Oversight",
    description:
      "AI drafts inspections, work orders, and safety playbooks; you confirm, edit, or assign with one tap."
  },
  {
    title: "Voice-Friendly Everywhere",
    description:
      "Hands dirty? Talk to the co-pilot. Automatic transcription, summaries, and task follow-ups keep your crews moving."
  }
];

const featureBlocks = [
  {
    icon: <WheatOff className="h-5 w-5 text-primary" />,
    title: "Site-Wise Hazard Maps",
    body:
      "Model every site: grain bins, confinement buildings, machine sheds, and fields. Track hazards, mitigations, weather windows, and restricted entry zones."
  },
  {
    icon: <MessageSquare className="h-5 w-5 text-primary" />,
    title: "AI Audit Partner",
    body:
      "Chat through monthly walkthroughs. PrairieGuard benchmarks against Iowa State University extension guidance and writes the formal audit package instantly."
  },
  {
    icon: <Sparkles className="h-5 w-5 text-primary" />,
    title: "Predictive Insights",
    body:
      "Blend incident history, sensor feeds, and crew certifications into proactive alerts before planting, harvest, or winter prep."
  },
  {
    icon: <Waves className="h-5 w-5 text-primary" />,
    title: "Weather & Chemical Sync",
    body:
      "Integrated drift warnings, manure management deadlines, and PPE checklists tailored to Iowa’s microclimates."
  }
];

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <section className="relative overflow-hidden border-b">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-24 sm:px-8">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <Badge variant="outline">Built for Iowa Agriculture</Badge>
              <Separator className="hidden h-4 sm:block" orientation="vertical" />
              <span className="text-sm text-muted-foreground">
                AI-native Environment, Health & Safety co-pilot
              </span>
            </div>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              PrairieGuard keeps your crews, livestock, and land protected while Iowa keeps moving.
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Farmers don’t have time for paperwork. PrairieGuard’s conversational workspace turns quick
              updates into polished EHS programs, incident reports, and compliance briefings—ready for auditors, lenders, and insurers.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/dashboard">
                  Launch PrairieGuard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="#features">See how it works</Link>
              </Button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {highlights.map((item) => (
              <Card key={item.title} className="border-primary/10 bg-primary/5">
                <CardContent className="space-y-3 p-6">
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="border-b bg-muted/30">
        <div className="mx-auto grid w-full max-w-5xl gap-6 px-6 py-20 sm:grid-cols-2 sm:px-8">
          {featureBlocks.map((feature) => (
            <Card key={feature.title}>
              <CardHeader className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  {feature.icon}
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{feature.body}</p>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="flex-1 bg-background">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-20 sm:px-8">
          <div className="grid gap-6 rounded-2xl border bg-card p-8 shadow-sm lg:grid-cols-[1.2fr_1fr]">
            <div className="space-y-4">
              <Badge variant="success">AI-first Operations</Badge>
              <h2 className="text-3xl font-semibold tracking-tight">
                From incident to insight in a single conversation
              </h2>
              <p className="text-base text-muted-foreground">
                Log a near-miss, request an audit, or ask for a nitrogen application checklist.
                PrairieGuard drafts forms, schedules follow-ups, and routes tasks to crews. You keep oversight without drowning in admin work.
              </p>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>• Multi-site dashboards tied to real Iowa land and livestock operations</li>
                <li>• Chat or start a voice note from tractor, truck, or office</li>
                <li>• Auto-generated compliance packets, SOPs, training agendas, and hazard controls</li>
                <li>• Offline-friendly checklists for poor connectivity zones</li>
              </ul>
            </div>
            <Card className="border-dashed border-primary/40 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  What PrairieGuard can draft for you
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>“Summarize today’s bin climb inspection for Site A with recommended fixes.”</p>
                <Separator />
                <p>“Create a spring chemical handling safety talk with Iowa-specific PPE requirements.”</p>
                <Separator />
                <p>“Compare incident trends between Story County and Boone County crews this season.”</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
