"use client";

import Image from "next/image";
import {
  ExternalLink,
  Folder,
  Github,
  Network,
  Users,
} from "lucide-react";
import { HyperText } from "@/components/ui/hyper-text";

type VisualKind = "network";

interface Project {
  name: string;
  category: string;
  description: string;
  techStack: string[];
  image?: string;
  visual?: VisualKind;
  link?: string;
  github?: string;
  gradientColors: {
    firstColor: string;
    secondColor: string;
  };
}

const projects: Project[] = [
  {
    name: "SCAIPS – Professional Networking Platform",
    category: "Previous internship project",
    description:
      "A networking platform connecting students, colleges, alumni, industry professionals and startups. Contributed to its full-stack development and API integration during an earlier web development internship.",
    techStack: ["React", "Node.js", "Express", "PostgreSQL", "Cloudinary"],
    visual: "network",
    gradientColors: { firstColor: "#2563eb", secondColor: "#10b981" },
  },
  {
    name: "OrbiQ Technologies Website",
    category: "Educational platform",
    description:
      "A website for a Java, Spring Boot and microservices training initiative, showcasing courses, educational content and institute information.",
    techStack: ["Next.js", "PostgreSQL", "Zoho Mail", "Tailwind CSS"],
    image: "/orbiqtechnologies.png",
    github: "https://github.com/VirajKoli/orbiq",
    gradientColors: { firstColor: "#3b82f6", secondColor: "#8b5cf6" },
  },
  {
    name: "CampusConnect",
    category: "Community platform",
    description:
      "A full-stack platform designed to bring students, faculty and campus communities together.",
    techStack: ["React", "Node.js", "Firebase", "Tailwind CSS"],
    image: "/campusconnect.png",
    link: "https://campus-connect-ten-theta.vercel.app/",
    github: "https://github.com/VirajKoli/campusconnect",
    gradientColors: { firstColor: "#f59e0b", secondColor: "#ef4444" },
  },
  {
    name: "Time Tracker",
    category: "Productivity application",
    description:
      "A time-tracking and productivity monitoring platform for managing and understanding time spent on work.",
    techStack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    image: "/timetracker.png",
    github: "https://github.com/0x1git/time-Machine",
    gradientColors: { firstColor: "#10b981", secondColor: "#06b6d4" },
  },
  {
    name: "RideConnect – Carpooling & Ride Sharing System",
    category: "Previous internship project",
    description:
      "A ride-sharing platform that connects vehicle owners and passengers traveling in the same direction, including driver document verification and platform charge calculations.",
    techStack: ["Java", "Spring Boot", "MySQL"],
    image: "/drscp.png",
    github: "https://github.com/Virajkoli/Infosys",
    gradientColors: { firstColor: "#f59e0b", secondColor: "#ef4444" },
  },
  {
    name: "College Event Website (Carvaan 2K25)",
    category: "College event website",
    description:
      "A dynamic website for Carvaan 2K25, the annual cultural festival of GCOEJ, showcasing event details, schedules and highlights.",
    techStack: ["EJS", "GSAP", "Node.js"],
    image: "/carvaan.png",
    link: "https://carvaan2k25-gcoej.onrender.com/",
    github: "https://github.com/Shubham07badgujar/Carvaan-2K25-Website",
    gradientColors: { firstColor: "#10b981", secondColor: "#06b6d4" },
  },
  // Previously hidden project; retained for later review.
  // {
  //   name: "Suraksha - Tourist Safety PWA",
  //   category: "Safety application",
  //   description: "A PWA for tourist safety, location tracking, emergency alerts and access to local emergency services.",
  //   techStack: ["Next.js", "Tailwind CSS"],
  //   image: "/suraksha.png",
  //   link: "https://suraksha-pwa.vercel.app/",
  //   github: "https://github.com/Virajkoli/tourist-safety-pwa",
  //   gradientColors: { firstColor: "#3b82f6", secondColor: "#8b5cf6" },
  // },
  {
    name: "StackIt – Developer Q&A Platform",
    category: "Hackathon project",
    description:
      "A minimal question-and-answer platform for developers to ask questions, share answers and engage in collaborative learning.",
    techStack: ["Next.js", "PostgreSQL", "Cloudinary", "Tailwind CSS"],
    image: "/stackit.png",
    github: "https://github.com/Virajkoli/StackIt_-Team-Hustlers-_Odoo",
    gradientColors: { firstColor: "#3b82f6", secondColor: "#8b5cf6" },
  },
];

const visualSteps = {
  network: [
    { label: "Students", icon: Users },
    { label: "Networking", icon: Network },
    { label: "Industry", icon: Users },
  ],
};

function ProjectVisual({ kind, colors }: { kind: VisualKind; colors: Project["gradientColors"] }) {
  const steps = visualSteps[kind];

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden px-3 py-7 sm:px-5"
      style={{
        background:
          "radial-gradient(ellipse at 20% 10%, " + colors.firstColor + "30, transparent 60%), radial-gradient(ellipse at 90% 90%, " + colors.secondColor + "25, transparent 55%), #0a0a0c",
      }}
    >
      <div
        className="absolute inset-0 opacity-20"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.065) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative flex min-w-0 items-start justify-center gap-2 sm:gap-3">
        {steps.map(({ label, icon: Icon }, index) => (
          <div key={label} className="flex items-start gap-2 sm:gap-3">
            <div className="flex min-w-0 flex-col items-center gap-2">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-zinc-950/80 sm:h-14 sm:w-14"
                style={{
                  borderColor: (index === 1 ? colors.secondColor : colors.firstColor) + "60",
                  color: index === 1 ? colors.secondColor : colors.firstColor,
                }}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <span className="whitespace-nowrap text-[11px] font-medium text-zinc-300 sm:text-xs">{label}</span>
            </div>
            {index < steps.length - 1 && (
              <div className="flex h-12 items-center text-zinc-600 sm:h-14" aria-hidden="true">
                <span className="h-px w-4 bg-zinc-600" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const colors = project.gradientColors;
  const accent = "linear-gradient(90deg, " + colors.firstColor + ", " + colors.secondColor + ")";
  const hasLinks = Boolean(project.github || project.link);

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition-colors duration-300 hover:border-zinc-600">
      <div className="relative w-full shrink-0 overflow-hidden bg-zinc-950 aspect-[16/9]">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.name + " project screenshot"}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : project.visual ? (
          <ProjectVisual kind={project.visual} colors={colors} />
        ) : null}
        <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: accent }} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium text-zinc-400">{project.category}</p>
        </div>
        <h3 className="font-bold leading-snug text-white text-lg">{project.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((technology) => (
            <span key={technology} className="rounded-md border border-zinc-800 bg-black/25 px-2.5 py-1.5 text-xs text-zinc-300">
              {technology}
            </span>
          ))}
        </div>

        {hasLinks && (
          <div className="mt-auto flex flex-wrap gap-2 pt-5">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                View code
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-xs font-medium text-blue-300 transition-colors hover:border-blue-500/40 hover:bg-blue-500/20 hover:text-white"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Live demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-7xl w-full mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <Folder className="w-8 h-8 text-zinc-400 mx-auto mb-4" />
          <HyperText className="text-4xl sm:text-5xl font-bold mb-4" duration={1000}>
            Featured Projects
          </HyperText>
          <p className="text-zinc-400 text-lg">Selected full-stack applications, internship and hackathon projects</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
