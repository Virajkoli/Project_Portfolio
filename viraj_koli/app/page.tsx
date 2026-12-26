"use client";

import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SkillsSection from "@/components/SkillsSection";
import { Calendar, MapPin, BrainCircuit, Cloud } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { AuroraText } from "@/components/ui/aurora-text";

const earlierExperience = [
  {
    company: "Infosys Springboard",
    role: "Java Developer Intern",
    period: "Aug 2025 – Oct 2025",
    logo: "/infosys.png",
    description: "Developed RideConnect, a ride-sharing platform using Java and Spring Boot.",
    technologies: ["Java", "Spring Boot", "MySQL"],
  },
  {
    company: "Electrosoft Systems",
    role: "Full Stack Web Developer Intern",
    period: "Jun 2025 – Jul 2025",
    logo: "/electrosoft.png",
    description: "Gained hands-on experience in full-stack web application development.",
    technologies: ["Full Stack Development", "Web Applications"],
  },
];

const campusExperience = [
  {
    role: "Accounts & Finance Co-Coordinator",
    organization: "Tech Carvaan",
    period: "2025 – 2026",
  },
  {
    role: "Managing Editor",
    organization: "SCC Magazine",
    period: "Oct 2024 – Jun 2025",
  },
  {
    role: "SRC Member",
    organization: "Student activities",
    period: "Nov 2024 – Jun 2025",
  },
  {
    role: "Software Development Cell Member",
    organization: "Software Development Cell",
    period: "Joined Oct 2024",
  },
];

const currentExperience = {
  company: "Crave Infotech",
  logo: "/crave-infotech.webp",
  role: "Enterprise AI & SAP Development",
  period: "Jun 2026 – Present",
  location: "Pune, Maharashtra",
  summary: "Building AI-powered solutions for enterprise business processes, combining agentic AI, SAP technologies and system integration.",
  highlights: [
    "Developed and tested custom Joule agents and skills for enterprise business workflows.",
    "Worked on MCP-based integrations with SAP S/4HANA OData APIs and enterprise data sources.",
    "Built knowledge graph-based agent workflows using SAP HANA Cloud, RDF and SPARQL.",
    "Deployed and validated AI integrations on SAP BTP and Cloud Foundry, including authentication and connectivity.",
  ],
  technologies: ["SAP Joule", "SAP BTP", "MCP", "Agentic AI", "HANA Knowledge Graph", "SAP AI Core"],
};

const experienceBorderStyles = `
/* Experience card animated borders */
@property --experience-border-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

@keyframes experience-border-rotate {
  to { --experience-border-angle: 360deg; }
}

.experience-gradient-border {
  --experience-border-angle: 0deg;
  --experience-card-bg: #101012;
  border: 1px solid transparent;
  background:
    linear-gradient(var(--experience-card-bg), var(--experience-card-bg)) padding-box,
    conic-gradient(
      from var(--experience-border-angle),
      #2563eb 0deg,
      #a855f7 65deg,
      #ec4899 125deg,
      #f97316 190deg,
      #22d3ee 265deg,
      #2563eb 360deg
    ) border-box;
  animation: experience-border-rotate 10s linear infinite;
}

.experience-gradient-border--featured {
  --experience-card-bg: #111218;
  animation-duration: 8s;
  box-shadow: 0 0 24px rgb(59 130 246 / 0.09);
}

@media (prefers-reduced-motion: reduce) {
  .experience-gradient-border {
    animation: none;
  }
}
`;

export default function Home() {
  const [craveLogoState, setCraveLogoState] = useState<"loading" | "loaded" | "missing">("loading");

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black">
      <HeroSection />

      <AboutSection />

      <SkillsSection />

      {/* Experience Section */}
      <section
        id="experience"
        className="min-h-screen flex items-center justify-center px-4 py-20"
      >
        <style>{experienceBorderStyles}</style>
        <div className="max-w-7xl w-full mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <Calendar className="w-8 h-8 text-zinc-400 mx-auto mb-4" />
            <AuroraText className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              Professional Experience
            </AuroraText>
            <p className="text-zinc-400 text-lg">
              My journey from software development to enterprise AI
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            {/* Current experience */}
            <article className="experience-gradient-border experience-gradient-border--featured relative min-w-0 overflow-hidden rounded-2xl p-5 sm:p-8">
              <div className="flex flex-wrap items-start gap-4">
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-blue-500/25 bg-blue-500/10 sm:h-20 sm:w-20">
                  <BrainCircuit className="h-9 w-9 text-blue-400" aria-hidden="true" />
                  {craveLogoState !== "missing" && (
                    <Image
                      src={currentExperience.logo}
                      alt={currentExperience.company}
                      width={80}
                      height={80}
                      unoptimized
                      className={"absolute inset-0 h-full w-full bg-white object-contain p-1 transition-opacity " + (craveLogoState === "loaded" ? "opacity-100" : "opacity-0")}
                      onLoad={() => setCraveLogoState("loaded")}
                      onError={() => setCraveLogoState("missing")}
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-blue-400">
                    {currentExperience.company} · AI Team
                  </p>
                  <h3 className="mt-1 text-xl font-bold leading-tight text-white sm:text-2xl">
                    {currentExperience.role}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400 sm:text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {currentExperience.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {currentExperience.location}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {currentExperience.summary}
              </p>

              <ul className="mt-5 space-y-3 border-t border-zinc-800 pt-5">
                {currentExperience.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {currentExperience.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2.5 py-1.5 text-xs font-medium text-blue-200"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>

            {/* Previous professional experience */}
            <div className="flex min-w-0 flex-col gap-6">
              {earlierExperience.map((experience) => (
                <article
                  key={experience.company}
                  className="flex flex-1 flex-col rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 transition-colors duration-300 hover:border-zinc-600 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-2">
                      <Image
                        src={experience.logo}
                        alt={experience.company}
                        width={40}
                        height={40}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-zinc-400">{experience.company}</p>
                      <h3 className="mt-1 text-base font-semibold leading-snug text-white sm:text-lg">{experience.role}</h3>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-zinc-400">
                        <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {experience.period}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">{experience.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {experience.technologies.map((technology) => (
                      <span key={technology} className="rounded-md border border-zinc-800 bg-black/30 px-2.5 py-1 text-xs text-zinc-300">
                        {technology}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Campus leadership is grouped separately from employment */}
          <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-7">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-2">
                <Image
                  src="/gcoej.png"
                  alt="Government College of Engineering, Jalgaon"
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold text-white sm:text-xl">Campus Leadership</h3>
                <p className="mt-1 text-sm text-zinc-400">Government College of Engineering, Jalgaon</p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {campusExperience.map((experience) => (
                <article
                  key={experience.role}
                  className="min-w-0 rounded-xl border border-zinc-800 bg-black/25 p-4"
                >
                  <p className="text-xs text-zinc-500">{experience.period}</p>
                  <h4 className="mt-2 text-sm font-semibold leading-snug text-white">{experience.role}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{experience.organization}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProjectsSection />

      <ContactSection />

      <Footer />
    </main>
  );
}
