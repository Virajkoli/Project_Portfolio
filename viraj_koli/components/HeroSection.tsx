"use client";

import { useEffect, useState } from "react";
import { Github, Instagram, Linkedin, RotateCcw } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Meteors } from "@/components/ui/meteors";
import { Starfield } from "@/components/ui/starfield";
import { SaturnBackdrop } from "@/components/ui/saturn-backdrop";
import { HyperText } from "@/components/ui/hyper-text";

const achievements = [
  {
    name: "SAP Certified – Joule Studio Developer",
    result: "Dec 2026",
    color: "text-emerald-400",
  },
  {
    name: "GHR.Hack 1.0 · National Hackathon",
    result: "1st Runner-up",
    color: "text-amber-400",
  },
  {
    name: "NPTEL Java Certification",
    result: "Gold · Top 2%",
    color: "text-yellow-400",
  },
  {
    name: "Odoo National Hackathon",
    result: "Top 55 / 5000+ teams",
    color: "text-violet-400",
  },
  {
    name: "IBM SkillsBuild",
    result: "AI Agent Architect",
    color: "text-cyan-400",
  },
];

const terminalCommand = "viraj --achievements";
const characterDuration = 34;
const outputInterval = 300;
const commandDuration = terminalCommand.length * characterDuration;
const outputStart = commandDuration + 200;
const totalDuration = outputStart + achievements.length * outputInterval + 150;

const socials = [
  { name: "GitHub", href: "https://github.com/VirajKoli", icon: Github },
  { name: "Instagram", href: "https://instagram.com/_r4j.44_", icon: Instagram },
  { name: "LinkedIn", href: "https://linkedin.com/in/viraj-koli-a65637255", icon: Linkedin },
];

function AchievementTerminal() {
  const reducedMotion = useReducedMotion();
  const [elapsed, setElapsed] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const started = performance.now();
    const timer = window.setInterval(() => {
      const next = Math.min(performance.now() - started, totalDuration);
      setElapsed(next);
      if (next >= totalDuration) window.clearInterval(timer);
    }, 34);

    return () => window.clearInterval(timer);
  }, [run, reducedMotion]);

  const progress = reducedMotion ? totalDuration : elapsed;
  const typed = terminalCommand.slice(0, Math.floor(progress / characterDuration));
  const revealed = Math.min(
    achievements.length,
    Math.max(0, Math.floor((progress - outputStart) / outputInterval) + 1)
  );
  const finished = progress >= totalDuration;

  function replay() {
    setElapsed(0);
    setRun((current) => current + 1);
  }

  return (
    <div className="w-full max-w-3xl overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/90 text-left shadow-[0_0_36px_rgba(59,130,246,0.07)] backdrop-blur-sm">
      <div className="flex items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/60 px-4 py-2">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
        </div>
        <span className="min-w-0 truncate text-center font-mono text-[10px] text-zinc-500 sm:text-xs">
          viraj@portfolio: ~/achievements
        </span>
        <button
          type="button"
          onClick={replay}
          disabled={Boolean(reducedMotion)}
          title="Replay terminal animation"
          aria-label="Replay terminal animation"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white focus-visible:outline-2 focus-visible:outline-blue-500 disabled:opacity-40"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="px-4 py-3 font-mono text-xs sm:px-5 sm:py-4 sm:text-sm">
        {/* The animation is visual; the complete list remains available to screen readers. */}
        <div className="sr-only">
          <h2>Recent achievements</h2>
          <ul>
            {achievements.map((achievement) => (
              <li key={achievement.name}>{achievement.name}: {achievement.result}</li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true">
          <div className="flex min-h-5 items-center gap-2 text-emerald-400">
            <span className="font-semibold">$</span>
            <span className="break-all text-zinc-100">{typed}</span>
            {progress < commandDuration && (
              <span className="inline-block h-4 w-1.5 animate-pulse bg-emerald-400 motion-reduce:animate-none" />
            )}
          </div>

          <div className="mt-3 space-y-2 border-l border-zinc-800 pl-3 sm:mt-3 sm:space-y-1.5 sm:pl-4">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.name}
                className={[
                  "grid grid-cols-[minmax(0,1fr)] gap-x-3 gap-y-0.5 transition-all duration-300 motion-reduce:transition-none sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline",
                  index < revealed ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                ].join(" ")}
              >
                <div className="flex min-w-0 items-start gap-2">
                  <span className={"shrink-0 " + achievement.color}>✓</span>
                  <span className="leading-relaxed text-zinc-300">{achievement.name}</span>
                </div>
                <span className={"pl-4 text-[11px] font-semibold sm:pl-0 sm:text-right sm:text-xs " + achievement.color}>
                  {achievement.result}
                </span>
              </div>
            ))}
          </div>

          <div className={"mt-3 flex min-h-5 items-center gap-2 text-emerald-400 transition-opacity duration-300 " + (finished ? "opacity-100" : "opacity-0")}>
            <span>$</span>
            <span className="inline-block h-3.5 w-1.5 animate-pulse bg-emerald-400 motion-reduce:animate-none" />
          </div>
        </div>
      </div>
    </div>
  );
}

function IndiaTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    const update = () => setTime(formatter.format(new Date()).toUpperCase());
    const initial = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 15_000);

    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
    };
  }, []);

  return <span className="text-sm tabular-nums text-zinc-300">{time ? time + " IST" : "India · IST"}</span>;
}

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden px-4 pb-10 pt-24 sm:px-6 lg:px-8 lg:pb-6 lg:pt-20"
    >
      <Starfield />
      <SaturnBackdrop />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
        <Meteors number={12} minDelay={0.8} maxDelay={8} minDuration={6} maxDuration={14} />
      </div>

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center">
        <h1 className="flex flex-wrap items-baseline justify-center gap-x-3 text-4xl font-bold leading-tight text-white sm:gap-x-4 sm:text-5xl md:text-6xl lg:text-7xl">
          <span>Hi, I&apos;m</span>
          <HyperText
            as="span"
            className="text-4xl font-bold text-blue-500 sm:text-5xl md:text-6xl lg:text-7xl"
            duration={1000}
          >
            Viraj Koli
          </HyperText>
        </h1>

        <h2 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl md:text-3xl">
          AI &amp; Full Stack Developer
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Agentic AI · SAP Joule &amp; BTP · Enterprise Integrations
        </p>

        <div className="mt-6 flex w-full justify-center sm:mt-7">
          <AchievementTerminal />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500 motion-reduce:animate-none" aria-hidden="true" />
            <span className="text-sm text-zinc-300">Working in Enterprise AI</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-blue-500" aria-hidden="true" />
            <IndiaTime />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-4">
          {socials.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-full border border-zinc-800 bg-zinc-900 p-3 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-800"
              aria-label={name}
            >
              <Icon className="h-5 w-5 text-zinc-400 transition-colors group-hover:text-white" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
