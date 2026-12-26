import { skillsStyles } from "@/lib/portfolio-section-styles";
import { Activity, Blocks, Bot, BrainCircuit, ChartNoAxesCombined, Cloud, Code2, Cpu, Database, FileCode, GitBranch, Layers, Monitor, Network, Plug, Route, Search, Server, ShieldCheck, Workflow } from "lucide-react";
import { HyperText } from "@/components/ui/hyper-text";
import type { CSSProperties } from "react";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiNextdotjs,
  SiSpring,
  SiSocketdotio,
  SiGit,
  SiGithub,
  SiDocker,
  SiMysql,
  SiPostgresql,
  SiRedis,
  SiSupabase,
  SiAmazon,
  SiFirebase,
  SiVercel,
  SiFigma,
  SiSap,
  SiPython,
  SiLangchain,
  SiN8N,
  SiKubernetes,
  SiNginx,
  SiCloudfoundry,
  SiBootstrap,
} from "react-icons/si";

import { FaJava } from "react-icons/fa";

// Current skills, organized by area of expertise.
const skillGroups = [
  {
    title: "AI & Agentic Systems",
    skills: [
      { name: "LLMs & Prompt Engineering", icon: BrainCircuit, color: "text-violet-400" },
      { name: "Multi-Agent Systems", icon: Bot, color: "text-blue-400" },
      { name: "MCP Servers & Clients", icon: Plug, color: "text-violet-400" },
      { name: "LangChain", icon: SiLangchain, color: "text-emerald-400" },
      { name: "LangGraph", icon: Network, color: "text-emerald-400" },
      { name: "LangSmith", icon: Activity, color: "text-blue-400" },
      { name: "Knowledge Graph Agents", icon: Network, color: "text-purple-400" },
      { name: "LLM Evaluation", icon: ChartNoAxesCombined, color: "text-cyan-400" },
      { name: "AI Guardrails", icon: ShieldCheck, color: "text-green-400" },
      { name: "n8n", icon: SiN8N, color: "text-rose-400" },
    ],
  },
  {
    title: "SAP AI & BTP",
    skills: [
      { name: "Joule Studio Classic", icon: SiSap, color: "text-blue-400" },
      { name: "Joule Studio 2.0", icon: Bot, color: "text-blue-400" },
      { name: "Custom Joule Agents & Skills", icon: Blocks, color: "text-cyan-400" },
      { name: "SAP AI Core", icon: Cpu, color: "text-blue-500" },
      { name: "SAP AI Launchpad", icon: Layers, color: "text-cyan-400" },
      { name: "SAP BTP", icon: SiSap, color: "text-sky-500" },
      { name: "Destination Service", icon: Route, color: "text-sky-400" },
      { name: "Cloud Foundry", icon: SiCloudfoundry, color: "text-blue-400" },
      { name: "SAP Build Process Automation", icon: Workflow, color: "text-indigo-400" },
      { name: "SAP Build Work Zone", icon: Blocks, color: "text-blue-400" },
    ],
  },
  {
    title: "Frontend & UI",
    skills: [
      { name: "React", icon: SiReact, color: "text-cyan-400" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
      { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-400" },
      { name: "Bootstrap", icon: SiBootstrap, color: "text-purple-500" },
      { name: "SAP Fiori / UI5", icon: SiSap, color: "text-blue-400" },
      { name: "HTML5", icon: SiHtml5, color: "text-orange-500" },
      { name: "CSS3", icon: SiCss3, color: "text-blue-500" },
      { name: "Figma", icon: SiFigma, color: "text-purple-400" },
    ],
  },
  {
    title: "Backend & Programming",
    skills: [
      { name: "Java", icon: FaJava, color: "text-orange-600" },
      { name: "Spring Boot", icon: SiSpring, color: "text-green-500" },
      { name: "Microservices", icon: Server, color: "text-green-400" },
      { name: "Python", icon: SiPython, color: "text-yellow-400" },
      { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
      { name: "Express.js", icon: SiExpress, color: "text-zinc-300" },
      { name: "REST APIs", icon: FileCode, color: "text-cyan-400" },
      { name: "WebSockets / Socket.io", icon: SiSocketdotio, color: "text-white" },
    ],
  },
  {
    title: "Data & Integration",
    skills: [
      { name: "SAP HANA Cloud", icon: Database, color: "text-blue-400" },
      { name: "HANA Knowledge Graph Engine", icon: Network, color: "text-sky-400" },
      { name: "S/4HANA OData APIs", icon: SiSap, color: "text-sky-500" },
      { name: "SPARQL", icon: Search, color: "text-purple-400" },
      { name: "RDF & Ontologies", icon: Network, color: "text-violet-400" },
      { name: "API Metadata Processing", icon: FileCode, color: "text-cyan-400" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-500" },
      { name: "MongoDB", icon: SiMongodb, color: "text-green-500" },
      { name: "MySQL", icon: SiMysql, color: "text-blue-400" },
      { name: "Redis", icon: SiRedis, color: "text-red-500" },
      { name: "Supabase", icon: SiSupabase, color: "text-green-400" },
      { name: "Firebase", icon: SiFirebase, color: "text-yellow-500" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "Docker", icon: SiDocker, color: "text-blue-500" },
      { name: "Kubernetes", icon: SiKubernetes, color: "text-blue-500" },
      { name: "Nginx", icon: SiNginx, color: "text-green-500" },
      { name: "CI/CD", icon: GitBranch, color: "text-purple-400" },
      { name: "AWS", icon: SiAmazon, color: "text-orange-500" },
      { name: "Cloud Deployment", icon: Cloud, color: "text-sky-400" },
      { name: "Git", icon: SiGit, color: "text-orange-600" },
      { name: "GitHub", icon: SiGithub, color: "text-white" },
      { name: "Vercel", icon: SiVercel, color: "text-white" },
    ],
  },
];


const groupPresentation = [
  { id: "skill-agentic-ai", short: "AI & Agents", icon: BrainCircuit, accent: "#a78bfa", description: "Agent architectures, reasoning, orchestration and evaluation" },
  { id: "skill-sap-ai", short: "SAP AI & BTP", icon: Bot, accent: "#38bdf8", description: "Enterprise-grade agents, extensibility and business process automation" },
  { id: "skill-frontend", short: "Frontend", icon: Monitor, accent: "#22d3ee", description: "Responsive interfaces and modern web experiences" },
  { id: "skill-backend", short: "Backend", icon: Server, accent: "#4ade80", description: "Application logic, APIs and distributed services" },
  { id: "skill-data", short: "Data & Integration", icon: Database, accent: "#c084fc", description: "Connected enterprise data, knowledge graphs and databases" },
  { id: "skill-cloud", short: "Cloud & DevOps", icon: Cloud, accent: "#60a5fa", description: "Deployment, containerization and delivery workflows" },
];

type Point = readonly [number, number];
const desktopPoints: Point[] = [[34, 22], [66, 22], [12, 68], [36, 68], [64, 68], [88, 68]];
const mobilePoints: Point[] = [[25, 14], [75, 14], [25, 43], [75, 43], [25, 72], [75, 72]];
const connections = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 4], [1, 5], [2, 3], [3, 4], [4, 5]];

// Thin clipped polygons connect the actual responsive node coordinates.
function connectionPath(a: Point, b: Point) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = Math.hypot(dx, dy);
  const ox = -dy / length * 0.15;
  const oy = dx / length * 0.26;
  return `polygon(${a[0] + ox}% ${a[1] + oy}%, ${b[0] + ox}% ${b[1] + oy}%, ${b[0] - ox}% ${b[1] - oy}%, ${a[0] - ox}% ${a[1] - oy}%)`;
}

function SkillConstellation() {
  return (
    <nav aria-label="Skill constellation" className="skill-constellation-panel mb-9 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/30 px-4 pt-4 sm:mb-11 sm:px-6 sm:pt-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="text-sm font-semibold text-white sm:text-base">Skill constellation</h2>
        <p className="text-xs text-zinc-400">Select a star to explore its skill set</p>
      </div>
      <div className="skill-constellation-map">
        {connections.map(([from, to], index) => (
          <span key={`${from}-${to}`} aria-hidden="true" className="skill-constellation-edge" style={{
            "--edge-path": connectionPath(desktopPoints[from], desktopPoints[to]),
            "--edge-mobile-path": connectionPath(mobilePoints[from], mobilePoints[to]),
            "--edge-from": groupPresentation[from].accent,
            "--edge-to": groupPresentation[to].accent,
            "--edge-delay": `${-index * 0.63}s`,
          } as CSSProperties} />
        ))}
        {groupPresentation.map(({ id, short, accent }, index) => (
          <a key={id} href={`#${id}`} aria-label={`Explore ${skillGroups[index].title}`} className={"skill-constellation-node " + (index < 2 ? "skill-constellation-core" : "")} style={{
            "--node-x": `${desktopPoints[index][0]}%`, "--node-y": `${desktopPoints[index][1]}%`,
            "--node-mobile-x": `${mobilePoints[index][0]}%`, "--node-mobile-y": `${mobilePoints[index][1]}%`,
            "--node-color": accent,
            "--node-delay": `${-index * 0.8}s`,
          } as CSSProperties}>
            <span className="skill-constellation-star" aria-hidden="true"><span /></span>
            <span className="skill-constellation-label">{short}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}

function SkillCard({ group, index }: { group: (typeof skillGroups)[number]; index: number }) {
  const { id, icon: CategoryIcon, accent, description } = groupPresentation[index];
  const primary = index < 2;
  const style = { '--skill-accent': accent } as CSSProperties;

  return (
    <article id={id} tabIndex={-1} style={style} className={"skill-showcase-card group relative min-w-0 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/45 p-5 sm:p-6 " + (primary ? "skill-showcase-primary" : "")}>
      <div aria-hidden="true" className="skill-card-glow" />
      <div className="relative">
        <div className="flex items-start gap-3.5">
          <div className="skill-category-icon flex shrink-0 items-center justify-center rounded-xl" style={{ width: primary ? 50 : 44, height: primary ? 50 : 44 }}>
            <CategoryIcon className={primary ? "h-6 w-6" : "h-5 w-5"} aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <h3 className={"font-semibold leading-snug text-white " + (primary ? "text-xl sm:text-2xl" : "text-lg")}>{group.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">{description}</p>
          </div>
        </div>
        <div className={primary ? "mt-5 grid grid-cols-2 gap-2 sm:gap-2.5" : "mt-5 flex flex-wrap gap-2"}>
          {group.skills.map(({ name, icon: SkillIcon, color }) => (
            <div key={name} className={"skill-unit flex min-w-0 items-center gap-2 rounded-lg border border-zinc-800/90 bg-black/30 " + (primary ? "min-h-12 p-2.5 sm:px-3 sm:py-3" : "px-2.5 py-2")}>
              <SkillIcon className={(primary ? "h-5 w-5 sm:h-6 sm:w-6" : "h-4 w-4 sm:h-5 sm:w-5") + " shrink-0 " + color} aria-hidden="true" />
              <span className="min-w-0 text-xs font-medium leading-snug text-zinc-200 sm:text-sm">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="relative px-4 py-20 sm:py-24">
      <style>{skillsStyles}</style>
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12 text-center sm:mb-16">
          <Code2 className="mx-auto mb-4 h-8 w-8 text-zinc-400" aria-hidden="true" />
          <HyperText className="mb-4 text-4xl font-bold sm:text-5xl" duration={1000}>Skills & Technologies</HyperText>
          <p className="text-lg text-zinc-400">My focus on enterprise AI, backed by full-stack engineering.</p>
        </div>
        <SkillConstellation />
        <div className="mb-4 flex items-center gap-3">
          <h2 className="text-sm font-semibold text-zinc-300 sm:text-base">Core expertise</h2>
          <div className="h-px flex-1 bg-linear-to-r from-zinc-700/70 to-transparent" aria-hidden="true" />
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {skillGroups.slice(0, 2).map((group, index) => <SkillCard key={group.title} group={group} index={index} />)}
        </div>
        <div className="mb-4 mt-8 flex items-center gap-3 sm:mt-10">
          <h2 className="text-sm font-semibold text-zinc-300 sm:text-base">Engineering toolkit</h2>
          <div className="h-px flex-1 bg-linear-to-r from-zinc-700/70 to-transparent" aria-hidden="true" />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.slice(2).map((group, index) => <SkillCard key={group.title} group={group} index={index + 2} />)}
        </div>
      </div>
    </section>
  );
}
