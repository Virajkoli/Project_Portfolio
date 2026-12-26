import { footerStyles } from "@/lib/portfolio-section-styles";
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, PROFILE_LOCATION } from "@/lib/contact";

const navigation = [
  { label: "Home", href: "#home" }, { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" }, { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" }, { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer id="footer" className="relative scroll-mt-16 overflow-hidden bg-[#030407]">
      <style>{footerStyles}</style>
      <div className="space-footer-scene relative overflow-hidden pt-4 sm:pt-7">
        <div className="space-footer-stars" aria-hidden="true" />
        <div className="space-footer-planet" aria-hidden="true">
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <div className="space-footer-planet-image">
              <Image src="/earth-blue-marble.jpg" alt="" fill unoptimized sizes="(min-width: 1000px) 1050px, 100vw" className="object-cover" />
            </div>
            <div className="space-footer-planet-shade" />
          </div>
        </div>
        <a href="#home" aria-label="Viraj Koli - back to home" className="space-footer-wordmark relative z-10">VIRAJ KOLI</a>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#030407] via-[#030407]/90 to-transparent" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-xl bg-linear-to-r from-transparent via-blue-500/40 to-transparent" />
        <div className="grid gap-9 pb-10 md:grid-cols-[1.3fr_0.8fr_1fr]">
          <div>
            <p className="text-lg font-semibold tracking-tight text-white">AI & Full Stack Developer</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">Building intelligent applications at the intersection of agentic AI, SAP BTP and modern software engineering.</p>
            <div className="mt-5 flex gap-2">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-lg border border-zinc-800 bg-black/40 p-2.5 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"><Github className="h-4 w-4" /></a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-lg border border-zinc-800 bg-black/40 p-2.5 text-zinc-400 transition-colors hover:border-blue-500/40 hover:text-blue-300"><Linkedin className="h-4 w-4" /></a>
              <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email" className="rounded-lg border border-zinc-800 bg-black/40 p-2.5 text-zinc-400 transition-colors hover:border-blue-500/40 hover:text-blue-300"><Mail className="h-4 w-4" /></a>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h4 className="mb-4 text-sm font-semibold text-white">Explore</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-zinc-400">
              {navigation.map((item) => <li key={item.href}><a href={item.href} className="transition-colors hover:text-white">{item.label}</a></li>)}
            </ul>
          </nav>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Connect</h4>
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-start gap-2.5 text-sm text-zinc-400 transition-colors hover:text-blue-300"><Mail className="mt-0.5 h-4 w-4 shrink-0" /><span className="break-all">{CONTACT_EMAIL}</span></a>
            <p className="mt-3 flex items-start gap-2.5 text-sm text-zinc-400"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{PROFILE_LOCATION}</p>
            <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-300 transition-colors hover:text-white">Get in touch <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-zinc-800 py-5">
          <p className="text-xs text-zinc-400">© {new Date().getFullYear()} Viraj Koli. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="https://science.nasa.gov/resource/blue-marble-2002/" target="_blank" rel="noopener noreferrer" className="text-[10px] text-zinc-500 hover:text-zinc-300">Earth: NASA Earth Observatory</a>
            <a href="#home" className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-white">Back to top <ArrowUp className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
