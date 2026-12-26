"use client";

import Image from "next/image";
import type { COBEOptions } from "cobe";
import {
  Award,
  BrainCircuit,
  Code2,
  GraduationCap,
  MapPin,
  Network,
  Orbit,
  Plug,
  User,
} from "lucide-react";
import { Globe } from "@/components/ui/globe";
import { HyperText } from "@/components/ui/hyper-text";
import { trajectoryStyles } from "@/lib/portfolio-section-styles";

const focusAreas = [
  {
    title: "Agentic AI",
    description: "Designing LLM-powered agents, multi-agent workflows, evaluation and guardrails.",
    icon: BrainCircuit,
    accent: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  },
  {
    title: "Enterprise SAP AI",
    description: "Building custom Joule agents and skills with SAP AI Core and BTP.",
    icon: Code2,
    accent: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  },
  {
    title: "MCP & API Integration",
    description: "Connecting AI systems to enterprise data and business processes through MCP and APIs.",
    icon: Plug,
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  },
  {
    title: "Knowledge Graphs",
    description: "Modeling and querying connected business knowledge with SAP HANA Cloud, RDF and SPARQL.",
    icon: Network,
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
];

const milestones = [
  {
    year: "2022–24",
    title: "Software engineering foundation",
    description: "Developed my full-stack skills through hands-on projects, Java and modern web technologies.",
    icon: GraduationCap,
    current: false,
  },
  {
    year: "2025",
    title: "Projects, internships & hackathons",
    description: "Gained development experience through Electrosoft Systems and Infosys Springboard internships, and competed in national-level hackathons.",
    icon: Code2,
    current: false,
  },
  {
    year: "2026",
    title: "Enterprise AI & SAP",
    description: "Started working on enterprise AI solutions and earned the SAP Joule Studio Developer certification.",
    icon: BrainCircuit,
    current: true,
  },
];

const globeConfig: COBEOptions = {
  width: 400,
  height: 400,
  onRender: () => { },
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 1,
  diffuse: 0.4,
  mapSamples: 12000,
  mapBrightness: 1.2,
  baseColor: [0.28, 0.28, 0.3],
  markerColor: [59 / 255, 130 / 255, 246 / 255],
  glowColor: [0.2, 0.24, 0.35],
  markers: [
    { location: [18.5204, 73.8567], size: 0.09 },
    { location: [20.9974, 75.5626], size: 0.055 },
  ],
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <User className="w-8 h-8 text-zinc-400 mx-auto mb-4" />
          <HyperText className="text-4xl sm:text-5xl font-bold mb-4" duration={1000}>
            About Me
          </HyperText>
          <p className="text-zinc-400 text-lg">From full-stack engineering to enterprise AI</p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)]">
          {/* Portrait and location */}
          <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50">
            <div className="relative min-h-[320px] flex-1 overflow-hidden sm:min-h-[380px] lg:min-h-[350px]">
              <Image
                src="/Me_normal.jpg"
                alt="Portrait of Viraj Koli"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[center_32%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <h3 className="text-2xl font-bold text-white sm:text-3xl">Viraj Koli</h3>
                <p className="mt-1 text-sm font-medium text-zinc-200 sm:text-base">AI & Full Stack Developer</p>
              </div>
            </div>

            <div className="relative flex min-h-[108px] items-center justify-between overflow-hidden border-t border-zinc-800 px-5 sm:px-7">
              <div className="relative z-10 min-w-0 py-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <MapPin className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  Based in Pune, India
                </div>
                <p className="mt-1.5 pl-6 text-xs text-zinc-400 sm:text-sm">Originally from Jalgaon, Maharashtra</p>
              </div>
              <div className="relative -mr-3 h-28 w-28 shrink-0 overflow-hidden sm:h-32 sm:w-32" aria-hidden="true">
                <Globe className="opacity-80" config={globeConfig} />
              </div>
            </div>
          </article>

          {/* Professional introduction */}
          <article className="flex min-w-0 flex-col justify-center rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8 lg:p-9">
            <h3 className="max-w-xl text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              Building intelligent software for{" "}
              <span className="text-blue-400">real business problems.</span>
            </h3>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              <p>
                I&apos;m Viraj Koli, an AI-focused software developer with a strong full-stack engineering foundation.
                My work combines agentic AI, enterprise systems and software development to build practical,
                reliable solutions that connect intelligent applications with real-world business processes.
              </p>
              <p>
                I work with SAP Joule, BTP and AI Core, Model Context Protocol (MCP), knowledge graphs and LLM
                workflows. Alongside AI, I bring experience with React, Next.js, Java, Spring Boot and backend
                development, allowing me to build solutions end to end — from integration and orchestration to
                intuitive user experiences.
              </p>
              <p>
                I enjoy understanding problems deeply, experimenting with new technologies and designing
                maintainable systems rather than simply building features.
              </p>
            </div>

            <div className="mt-7 grid gap-4 border-t border-zinc-800 pt-6 sm:grid-cols-2">
              <div className="flex min-w-0 items-start gap-3 rounded-xl border border-zinc-800 bg-black/25 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400">Education</p>
                  <p className="mt-1 text-sm font-semibold leading-snug text-white">B.Tech, Computer Engineering</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">Government College of Engineering, Jalgaon · 2026</p>
                </div>
              </div>
              <div className="flex min-w-0 items-start gap-3 rounded-xl border border-zinc-800 bg-black/25 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10 text-amber-400">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400">SAP Certification</p>
                  <p className="mt-1 text-sm font-semibold leading-snug text-white">SAP Joule Studio Developer</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">Certified · December 2026</p>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          {/* Current technical focus */}
          <section className="min-w-0 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-7">
            <h3 className="text-xl font-semibold text-white sm:text-2xl">What I&apos;m working on</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {focusAreas.map(({ title, description, icon: Icon, accent }) => (
                <article
                  key={title}
                  className="min-w-0 rounded-xl border border-zinc-800 bg-black/25 p-4 transition-colors duration-300 hover:border-zinc-600"
                >
                  <div className={"flex h-10 w-10 items-center justify-center rounded-lg border " + accent}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h4 className="mt-3 text-sm font-semibold text-white sm:text-base">{title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">{description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Career progression */}
          <section className="career-trajectory relative min-w-0 overflow-hidden rounded-2xl border border-zinc-800 p-5 sm:p-7">
            <style>{trajectoryStyles}</style>
            <h3 className="flex items-center gap-2 text-xl font-semibold text-white sm:text-2xl">
              <Orbit className="h-5 w-5 text-blue-400" aria-hidden="true" />
              Career trajectory
            </h3>
            <ol className="career-trajectory-list mt-6">
              {milestones.map(({ year, title, description, icon: Icon, current }) => (
                <li key={year} className={"career-trajectory-step " + (current ? "career-trajectory-current" : "")}>
                  <span className="career-trajectory-marker" aria-hidden="true"><Icon className="h-4 w-4" /></span>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <p className={"text-xs font-semibold tabular-nums " + (current ? "text-blue-300" : "text-zinc-400")}>{year}</p>
                    {current && <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium text-blue-300">Present</span>}
                  </div>
                  <h4 className="mt-1 text-base font-semibold leading-snug text-white">{title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{description}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </section>
  );
}
